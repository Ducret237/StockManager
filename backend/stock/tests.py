from django.contrib.auth.models import User

from rest_framework import status
from rest_framework.test import APITestCase

from .models import (
    Categorie,
    Fournisseur,
    Produit,
)


class StockManagerAPITests(APITestCase):

    def setUp(self):
        """
        Données utilisées avant chaque test.
        """

        self.user = User.objects.create_user(
            username="testuser",
            email="testuser@email.com",
            password="Test12345!"
        )

        self.categorie = Categorie.objects.create(
            nom="Informatique",
            description="Matériel informatique"
        )

        self.fournisseur = Fournisseur.objects.create(
            nom="Tech Distribution",
            telephone="8195551234",
            courriel="contact@tech.ca"
        )

        self.produit = Produit.objects.create(
            nom="Clavier mécanique",
            description="Clavier de test",
            prix=79.99,
            quantite=10,
            categorie=self.categorie,
            fournisseur=self.fournisseur
        )


    # =====================================================
    # TF-01 — LECTURE DES PRODUITS
    # =====================================================

    def test_liste_produits(self):

        response = self.client.get(
            "/api/produits/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK
        )

        self.assertEqual(
            len(response.data),
            1
        )


    # =====================================================
    # TF-02 — API PROTÉGÉE SANS AUTHENTIFICATION
    # =====================================================

    def test_mouvements_non_authentifie(self):

        response = self.client.get(
            "/api/mouvements/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )


    # =====================================================
    # TF-03 — ENTRÉE DE STOCK
    # =====================================================

    def test_entree_stock(self):

        self.client.force_authenticate(
            user=self.user
        )

        response = self.client.post(
            "/api/mouvements/",
            {
                "produit": self.produit.id,
                "type_mouvement": "ENTREE",
                "quantite": 5
            },
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.produit.refresh_from_db()

        self.assertEqual(
            self.produit.quantite,
            15
        )


    # =====================================================
    # TF-04 — SORTIE DE STOCK
    # =====================================================

    def test_sortie_stock(self):

        self.client.force_authenticate(
            user=self.user
        )

        response = self.client.post(
            "/api/mouvements/",
            {
                "produit": self.produit.id,
                "type_mouvement": "SORTIE",
                "quantite": 3
            },
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.produit.refresh_from_db()

        self.assertEqual(
            self.produit.quantite,
            7
        )


    # =====================================================
    # TF-05 — STOCK INSUFFISANT
    # =====================================================

    def test_sortie_stock_insuffisant(self):

        self.client.force_authenticate(
            user=self.user
        )

        response = self.client.post(
            "/api/mouvements/",
            {
                "produit": self.produit.id,
                "type_mouvement": "SORTIE",
                "quantite": 20
            },
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

        self.produit.refresh_from_db()

        # Le stock doit rester à 10
        self.assertEqual(
            self.produit.quantite,
            10
        )


    # =====================================================
    # TF-06 — MODIFICATION DIRECTE DU STOCK INTERDITE
    # =====================================================

    def test_modification_directe_quantite_refusee(self):

        self.client.force_authenticate(
            user=self.user
        )

        response = self.client.patch(
            f"/api/produits/{self.produit.id}/",
            {
                "quantite": 50
            },
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

        self.produit.refresh_from_db()

        self.assertEqual(
            self.produit.quantite,
            10
        )


    # =====================================================
    # TF-07 — CRÉATION DE COMPTE
    # =====================================================

    def test_creation_compte(self):

        response = self.client.post(
            "/api/register/",
            {
                "username": "nouveauuser",
                "email": "nouveau@email.com",
                "password": "Test12345!",
                "confirm_password": "Test12345!"
            },
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        utilisateur = User.objects.get(
            username="nouveauuser"
        )

        self.assertTrue(
            utilisateur.check_password(
                "Test12345!"
            )
        )


    # =====================================================
    # TF-08 — UTILISATEUR CONNECTÉ
    # =====================================================

    def test_utilisateur_connecte(self):

        self.client.force_authenticate(
            user=self.user
        )

        response = self.client.get(
            "/api/me/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK
        )

        self.assertEqual(
            response.data["username"],
            "testuser"
        )