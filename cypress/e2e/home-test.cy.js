describe("template spec", () => {
  it("passes", () => {
    cy.visit("http://localhost:5173/")
    cy.contains("h1", "Home")

    cy.contains("button", "sign in").should("exist")
    cy.contains("button", "sign in").click()

    cy.contains("button", "register").should("exist")
    cy.contains("button", "register").click()
  })
})
