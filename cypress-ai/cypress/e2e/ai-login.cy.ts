// describe("AI Login Test on SauceDemo", () => {
//   it("logs in using AI prompt", () => {
//     cy.visit("/"); // baseUrl will be https://www.saucedemo.com

//     const username = Cypress.env("USERNAME");
//     const password = Cypress.env("PASSWORD");

//     cy.prompt([
//       `Type ${username} in username field`,
//       `Type ${password} in password field`,
//       "Click login button",
//       "Verify products page is visible"
//     ]);
//   });
// });

describe("Manual Login Test on SauceDemo", () => {
  it("logs in using env credentials", () => {
    cy.visit("/");

    const username = Cypress.env("USERNAME");
    const password = Cypress.env("PASSWORD");

    cy.get("#user-name").type(username);
    cy.get("#password").type(password);
    cy.get("#login-button").click();

    cy.url().should("include", "/inventory.html");
  });
});
