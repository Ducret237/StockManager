import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, test } from "vitest";

import Login from "./Login";


describe("Page Login", () => {

  test("TR-01 - affiche correctement le formulaire de connexion", () => {

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    // Vérifie le titre
    expect(
      screen.getByRole("heading", { name: /connexion/i })
    ).toBeInTheDocument();

    // Vérifie le champ utilisateur
    expect(
      screen.getByLabelText(/nom d'utilisateur/i)
    ).toBeInTheDocument();

    // Vérifie le champ mot de passe
    expect(
      screen.getByLabelText("Mot de passe")
    ).toBeInTheDocument();

    // Vérifie le bouton de connexion
    expect(
      screen.getByRole("button", {
        name: /se connecter/i,
      })
    ).toBeInTheDocument();
  });

});

test("TR-02 - permet de saisir les identifiants de connexion", async () => {

  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  );

  const usernameInput =
    screen.getByLabelText(/nom d'utilisateur/i);

  const passwordInput =
    screen.getByLabelText("Mot de passe");

  await user.type(
    usernameInput,
    "testuser"
  );

  await user.type(
    passwordInput,
    "Test12345!"
  );

  expect(
    usernameInput
  ).toHaveValue("testuser");

  expect(
    passwordInput
  ).toHaveValue("Test12345!");
});