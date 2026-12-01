from django.contrib.auth.models import User
from django.contrib.auth.validators import UnicodeUsernameValidator
from django.db import transaction
from rest_framework import serializers
from .models import Categorie, Fournisseur, Produit, MouvementStock

# creation d'un serializer pour chaque modèle afin de gérer la sérialisation et la désérialisation des données

class CategorieSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categorie
        fields = [
            "id",
            "nom",
            "description",
        ]


class FournisseurSerializer(serializers.ModelSerializer):
    class Meta:
        model = Fournisseur
        fields = [
            "id",
            "nom",
            "courriel",
            "telephone",
        ]


class ProduitSerializer(serializers.ModelSerializer):
    categorie_nom = serializers.CharField(
        source="categorie.nom",
        read_only=True
    )
    fournisseur_nom = serializers.CharField(
        source="fournisseur.nom",
        read_only=True
    )

    class Meta:
        model = Produit
        fields = [
            "id",
            "nom",
            "description",
            "prix",
            "quantite",
            "categorie",
            "fournisseur",
            "categorie_nom",
            "fournisseur_nom",
        ]

    def validate(self, attrs):
        # Si self.instance existe, cela signifie qu'on modifie
        # un produit déjà enregistré.
        if self.instance is not None and "quantite" in attrs:
            nouvelle_quantite = attrs["quantite"]

            if nouvelle_quantite != self.instance.quantite:
                raise serializers.ValidationError({
                    "quantite": (
                        "La quantité ne peut pas être modifiée "
                        "directement. Utilisez un mouvement de stock."
                    )
                })

        return attrs

    def validate_nom(self, value):
        value = value.strip()

        if len(value) < 3:
            raise serializers.ValidationError(
                "Le nom doit contenir au moins 3 caractères."
            )

        return value

    def validate_description(self, value):
        if len(value) > 500:
            raise serializers.ValidationError(
                "La description ne doit pas dépasser 500 caractères."
            )

        return value

    def validate_prix(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Le prix doit être supérieur à 0."
            )

        return value

class MouvementStockSerializer(serializers.ModelSerializer):
    produit_nom = serializers.CharField(  # sérialise le nom du produit associé au mouvement de stock
        source="produit.nom",
        read_only=True
    )

    utilisateur_nom = serializers.SerializerMethodField() # sérialise le nom de l'utilisateur associé au mouvement de stock

    class Meta:
        model = MouvementStock
        fields = [
            "id",
            "type_mouvement",
            "quantite",
            "date",
            "produit",
            "produit_nom",
            "utilisateur",
            "utilisateur_nom",
        ]

        read_only_fields = [  # définit les champs en lecture seule pour éviter qu'ils ne soient modifiés lors de la création ou de la mise à jour d'un mouvement de stock
            "date",
            "utilisateur",
        ]

    def get_utilisateur_nom(self, obj): 
        if obj.utilisateur:
            return obj.utilisateur.username
        return None

    def validate_quantite(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "La quantité doit être supérieure à 0."
            )
        return value

    
# Garantit l'atomicité (tout ou rien) : si la mise à jour du stock ou la 
# création du mouvement échoue, aucun changement n'est appliqué en base de données

    @transaction.atomic
    def create(self, validated_data):
        produit = validated_data["produit"]
        type_mouvement = validated_data["type_mouvement"]
        quantite = validated_data["quantite"]

# Utilisation de select_for_update() pour verrouiller la ligne du produit pendant la transaction
        produit = Produit.objects.select_for_update().get(
            pk=produit.pk
        )

# Vérifie le type de mouvement et met à jour la quantité du produit en conséquence
        if type_mouvement == "ENTREE":
            produit.quantite += quantite

        elif type_mouvement == "SORTIE":
            if quantite > produit.quantite:
                raise serializers.ValidationError(
                    {
                        "quantite":
                        "Stock insuffisant pour effectuer cette sortie."
                    }
                )

            produit.quantite -= quantite

        produit.save()
        
# Crée un enregistrement de mouvement de stock avec les données validées
        mouvement = MouvementStock.objects.create(
            produit=produit,
            type_mouvement=type_mouvement,
            quantite=quantite,
            **{
                key: value
                for key, value in validated_data.items()
                if key not in [
                    "produit",
                    "type_mouvement",
                    "quantite",
                ]
            }
        )

        return mouvement


class RegisterSerializer(serializers.ModelSerializer):
    username = serializers.CharField(
        max_length=150,
        validators=[
            UnicodeUsernameValidator(
                message=(
                    "Le nom d'utilisateur ne peut contenir que des lettres, "
                    "des chiffres et les caractères @/./+/-/_ ."
                )
            )
        ],
        error_messages={
            "blank": "Le nom d'utilisateur est obligatoire.",
            "required": "Le nom d'utilisateur est obligatoire.",
            "max_length": "Le nom d'utilisateur ne peut pas dépasser 150 caractères.",
        },
    )
    email = serializers.EmailField(
        error_messages={
            "blank": "Le courriel est obligatoire.",
            "invalid": "Veuillez saisir une adresse courriel valide.",
            "required": "Le courriel est obligatoire.",
        }
    )
    password = serializers.CharField(
        write_only=True,
        min_length=8,
        error_messages={
            "min_length": "Le mot de passe doit contenir au moins 8 caractères.",
            "required": "Le mot de passe est obligatoire.",
        },
    )

    confirm_password = serializers.CharField(
        write_only=True,
        error_messages={
            "required": "La confirmation du mot de passe est obligatoire.",
        },
    )

    class Meta:
        model = User
        fields = [
            "username",
            "email",
            "password",
            "confirm_password",
        ]

    def validate_username(self, value):
        value = value.strip()

        if len(value) < 3:
            raise serializers.ValidationError(
                "Le nom d'utilisateur doit contenir au moins 3 caractères."
            )

        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError(
                "Ce nom d'utilisateur est déjà utilisé."
            )

        return value

    def validate_email(self, value):
        value = value.strip().lower()

        if not value:
            raise serializers.ValidationError(
                "Le courriel est obligatoire."
            )

        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "Ce courriel est déjà associé à un compte."
            )

        return value

    def validate(self, attrs):
        if attrs["password"] != attrs["confirm_password"]:
            raise serializers.ValidationError({
                "confirm_password":
                    "Les mots de passe ne correspondent pas."
            })

        return attrs

    def create(self, validated_data):
        validated_data.pop("confirm_password")

        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
        )

        return user