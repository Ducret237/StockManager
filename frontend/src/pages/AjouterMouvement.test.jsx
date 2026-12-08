import {
  render,
  screen,
  waitFor,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import {
  MemoryRouter,
} from "react-router-dom";

import {
  beforeEach,
  describe,
  expect,
  test,
  vi,
} from "vitest";

import api from "../api";
import AjouterMouvement from "./AjouterMouvement";


vi.mock("../api", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));


describe("Page AjouterMouvement", () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });


  test(
    "TR-14 - enregistre correctement un mouvement de stock",
    async () => {

      const user = userEvent.setup();


      // ==========================================
      // SIMULATION DE LA LISTE DES PRODUITS
      // ==========================================

      api.get.mockResolvedValueOnce({
        data: [
          {
            id: 1,
            nom: "Clavier mécanique",
            quantite: 10,
          },
          {
            id: 2,
            nom: "Souris sans fil",
            quantite: 5,
          },
        ],
      });


      // ==========================================
      // SIMULATION DU POST RÉUSSI
      // ==========================================

      api.post.mockResolvedValueOnce({
        data: {
          id: 1,
          produit: 1,
          type_mouvement: "ENTREE",
          quantite: 5,
        },
      });


      // ==========================================
      // AFFICHAGE DU COMPOSANT
      // ==========================================

      render(
        <MemoryRouter>
          <AjouterMouvement />
        </MemoryRouter>
      );


      // ==========================================
      // ATTENDRE LE CHARGEMENT DES PRODUITS
      // ==========================================

      expect(
        await screen.findByText(
          /clavier mécanique/i
        )
      ).toBeInTheDocument();


      // ==========================================
      // SÉLECTION DU PRODUIT
      // ==========================================

      const produitSelect =
        screen.getByLabelText(
          /produit/i
        );

      await user.selectOptions(
        produitSelect,
        "1"
      );


      // ==========================================
      // SÉLECTION DU TYPE DE MOUVEMENT
      // ==========================================

      const typeSelect =
        screen.getByLabelText(
          /type de mouvement/i
        );

      await user.selectOptions(
        typeSelect,
        "ENTREE"
      );


      // ==========================================
      // SAISIE DE LA QUANTITÉ
      // ==========================================

      const quantiteInput =
        screen.getByLabelText(
          /quantité/i
        );

      await user.type(
        quantiteInput,
        "5"
      );


      // ==========================================
      // ENREGISTREMENT
      // ==========================================

      await user.click(
        screen.getByRole(
          "button",
          {
            name: /enregistrer le mouvement/i,
          }
        )
      );


      // ==========================================
      // VÉRIFICATION DE L'APPEL API
      // ==========================================

      await waitFor(() => {

        expect(
          api.post
        ).toHaveBeenCalledWith(
          "mouvements/",
          {
            produit: 1,
            type_mouvement: "ENTREE",
            quantite: 5,
          }
        );

      });

    }
  );

});