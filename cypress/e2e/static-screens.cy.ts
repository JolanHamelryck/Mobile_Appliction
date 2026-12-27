describe("Campus tour screens", () => {
  beforeEach(() => {
    cy.viewport(390, 844);
  });

  it("shows the welcome screen and opens the campus tour", () => {
    cy.visit("/");

    cy.contains("Welcome to UCLL").should("be.visible");
    cy.get('[data-testid="start-tour-button"]').should("not.be.disabled");
    cy.get('[data-testid="start-tour-button"]').click();
    cy.contains("Campus tour").should("be.visible");
    cy.get('[role="tab"][aria-selected="true"]').should("contain", "Tour");
    cy.contains("Entrance").should("be.visible");
    cy.get('[data-testid="tour-next-button"]').click();
    cy.contains("Library").should("be.visible");
    cy.get('[data-testid="tour-next-button"]').click();
    cy.contains("Find your study spot").should("be.visible");
    cy.get('[data-testid="tour-back-button"]').click();
    cy.contains("Library").should("be.visible");
    cy.get('[data-testid="tour-back-button"]').click();
    cy.contains("Entrance").should("be.visible");
    cy.get('[data-testid="tour-back-button"]').click();
    cy.contains("Welcome to UCLL").should("be.visible");
    cy.get('[data-testid="start-tour-button"]').should("contain", "Continue the tour");
  });

  it("shows the profile in guest mode", () => {
    cy.visit("/profile");

    cy.contains("Hello, explorer").should("be.visible");
    cy.contains("You’re exploring in guest mode.").should("be.visible");
    cy.get('[data-testid="profile-login-button"]').should("be.visible");
    cy.get('[data-testid="dark-mode-switch"]').should("exist");
  });

  it("shows the completed screen after visiting every stop", () => {
    cy.visit("/");
    cy.clearLocalStorage();
    cy.reload();

    cy.get('[data-testid="start-tour-button"]').should("not.be.disabled").click();
    for (let stopIndex = 1; stopIndex < 6; stopIndex += 1) {
      cy.get('[data-testid="tour-next-button"]').click();
    }
    cy.get('[data-testid="tour-finish-button"]').click();

    cy.get('[data-testid="tour-completed"]').should("be.visible");
    cy.contains("6 of 6 stops visited").should("be.visible");
    cy.get('[data-testid="tour-completed-profile-button"]').should("be.visible");
    cy.get('[data-testid="tour-completed-restart-button"]').click();
    cy.contains("Welcome to UCLL").should("be.visible");
  });
});
