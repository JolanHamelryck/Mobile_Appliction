describe("Profile tour progress", () => {
  beforeEach(() => {
    cy.viewport(390, 844);
  });

  it("persists visited stops and resets tour progress", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", {
      statusCode: 500,
      body: { message: "Use dummy tour stops in the progress test." },
    });
    cy.visit("/");
    cy.clearLocalStorage();
    cy.reload();

    cy.get('[data-testid="start-tour-button"]').should("not.be.disabled").click();
    cy.get('[data-testid="tour-next-button"]').click();

    cy.visit("/profile");
    cy.contains("1 of 6 stops visited").should("be.visible");
    cy.reload();
    cy.contains("1 of 6 stops visited").should("be.visible");

    cy.get('[data-testid="profile-reset-button"]').click();
    cy.contains("0 of 6 stops visited").should("be.visible");
    cy.visit("/");
    cy.get('[data-testid="start-tour-button"]').should("contain", "Start the tour");
    cy.get('[data-testid="tour-completed"]').should("not.exist");
  });

  it("persists a favourite after reloading the stop", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", { statusCode: 500 });
    cy.visit("/");
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="start-tour-button"]').click();
    cy.get('[data-testid="favourite-toggle-entrance"]')
      .should("have.attr", "aria-label", "Add to favourites")
      .click()
      .should("have.attr", "aria-label", "Remove from favourites");
    cy.reload();
    cy.get('[data-testid="favourite-toggle-entrance"]')
      .should("have.attr", "aria-label", "Remove from favourites");
  });

  it("shows 360° views for the entrance, library and study stop's coffee lounge", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", { statusCode: 500 });
    cy.intercept("GET", "**/CampusMap/assets/360/**", {
      statusCode: 200,
      headers: { "content-type": "image/jpeg" },
      body: "",
    });
    cy.intercept("GET", "**/PXM_koffiehoek.jpg", {
      statusCode: 200,
      headers: { "content-type": "image/jpeg" },
      body: "",
    }).as("coffeeLoungePhoto");
    cy.visit("/");
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="start-tour-button"]').click();
    ["entrance", "library", "find-your-study-spot"].forEach((stopId) => {
      if (stopId === "find-your-study-spot") {
        cy.contains("The 360° view shows the coffee lounge, not C200.").should("be.visible");
      }
      cy.get(`[data-testid="panorama-open-${stopId}"]`).should("be.visible").click();
      cy.get('[data-testid="panorama-view"]').should("be.visible");
      if (stopId === "find-your-study-spot") {
        cy.contains("Coffee lounge").should("be.visible");
        cy.wait("@coffeeLoungePhoto");
      }
      cy.get('[data-testid="panorama-close-button"]').click();
      cy.get('[data-testid="panorama-view"]').should("not.exist");
      cy.get('[data-testid="tour-next-button"]').click();
    });

    ["cafeteria", "lecture-hall-a001", "student-services"].forEach(
      (stopId, index) => {
        cy.get(`[data-testid="favourite-toggle-${stopId}"]`).should("be.visible");
        cy.get('[data-testid^="panorama-open-"]').should("not.exist");
        if (index < 2) cy.get('[data-testid="tour-next-button"]').click();
      },
    );

    cy.visit("/map");
    cy.get('[data-testid="map-stop-list-find-your-study-spot"]').scrollIntoView().click();
    cy.get('[data-testid="panorama-open-find-your-study-spot"]').click();
    cy.contains("Coffee lounge").should("be.visible");
    cy.get('[data-testid="panorama-close-button"]').click();
  });

  it("describes the coffee lounge panorama in Dutch", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", { statusCode: 500 });
    cy.intercept("GET", "**/CampusMap/assets/360/**", {
      statusCode: 200,
      headers: { "content-type": "image/jpeg" },
      body: "",
    });
    cy.visit("/");
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="home-language-nl"]').click();
    cy.get('[data-testid="start-tour-button"]').click();
    cy.get('[data-testid="tour-next-button"]').click();
    cy.get('[data-testid="tour-next-button"]').click();
    cy.contains("De 360°-weergave toont de koffielounge, niet C200.").should("be.visible");
    cy.get('[data-testid="panorama-open-find-your-study-spot"]').click();
    cy.contains("Koffielounge").should("be.visible");
  });

  it("uses a placeholder for a stop without a photo", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", {
      statusCode: 200,
      body: [
        {
          id: "stub-no-photo",
          order: 1,
          title: "Stop without photo",
          description: "No photo yet.",
          category: "Study",
          building: "Campus Proximus",
          floor: 0,
          map_x: 200,
          map_y: 300,
          image_url: "",
          student_tip: "Start here.",
        },
      ],
    });
    cy.visit("/");
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="start-tour-button"]').click();
    cy.contains("Stop without photo").should("be.visible");
    cy.get('[data-testid="tour-image-placeholder"]').should("be.visible");
  });
});
