describe("Campus map", () => {
  beforeEach(() => {
    cy.viewport(390, 844);
  });

  it("opens a stop from a pin and distinguishes visited stops", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", {
      statusCode: 500,
      body: { message: "Use dummy tour stops in the map test." },
    });
    cy.visit("/map");
    cy.clearLocalStorage();
    cy.window().then((browserWindow) => {
      browserWindow.localStorage.setItem(
        "ucll-tour-state",
        JSON.stringify({
          state: {
            visitedStopIds: ["library"],
            favouriteStopIds: [],
            selectedFloor: 0,
            currentStopId: null,
            isTourCompleted: false,
          },
          version: 0,
        }),
      );
    });
    cy.reload();

    cy.get('[data-testid="floor-selector-2"]').click();
    cy.get('[data-testid="map-pin-library"]')
      .should("have.attr", "aria-label", "Library, visited");
    cy.get('[data-testid="floor-selector-0"]').click();
    cy.get('[data-testid="map-pin-entrance"]').click();
    cy.contains("Entrance").should("be.visible");

    cy.get('[data-testid="map-visit-stop-button"]').click();
    cy.contains("Entrance").should("be.visible");
    cy.get('[role="tab"][aria-selected="true"]').should("contain", "Tour");
  });

  it("renders stop titles returned by Supabase", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", {
      statusCode: 200,
      body: [
        {
          id: "stub-entrance",
          order: 1,
          title: "Supabase Entrance",
          title_nl: "Supabase Ingang",
          description: "Welcome to the campus.",
          category: "Arrival",
          building: "Campus Proximus",
          floor: 0,
          map_x: 200,
          map_y: 560,
          image_url: "/images/campus-welcome.png",
          student_tip: "Start here.",
        },
        {
          id: "stub-library",
          order: 2,
          title: "Supabase Library",
          description: "A place to study.",
          category: "Study",
          building: "Campus Proximus",
          floor: 1,
          map_x: 90,
          map_y: 180,
          image_url: "/images/library.png",
          student_tip: "Find a quiet spot.",
        },
      ],
    }).as("getTourStops");

    cy.visit("/");
    cy.wait("@getTourStops")
      .its("request.query.order")
      .should("eq", "order.asc");

    cy.get('[data-testid="start-tour-button"]').click();
    cy.contains("Supabase Entrance").should("be.visible");
    cy.get('[data-testid="tour-next-button"]').click();
    cy.contains("Supabase Library").should("be.visible");
    cy.get('[data-testid="tour-back-button"]').click();
    cy.get('[data-testid="tour-back-button"]').click();
    cy.get('[data-testid="home-language-nl"]').click();
    cy.get('[data-testid="explore-freely-link"]').click();
    cy.get('[data-testid="map-pin-stub-entrance"]').click();
    cy.contains("Supabase Ingang").should("be.visible");
    cy.get('[data-testid="map-visit-stop-button"]').click();
    cy.contains("Supabase Ingang").should("be.visible");
  });

  it("shows a schematic caption and selects a stop from the list", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", { statusCode: 500, body: {} });
    cy.visit("/map");
    cy.clearLocalStorage();
    cy.reload();
    cy.contains("Schematic map, not to scale").should("be.visible");
    cy.get('[data-testid="map-stop-list-library"]').scrollIntoView().click();
    cy.get('[data-testid="floor-selector-1"]').should("exist");
    cy.get('[data-testid="map-pin-library"]').should("exist");
    cy.get('[data-testid="map-visit-stop-button"]').scrollIntoView().should("be.visible");
  });

  it("shows viewBox coordinates in development calibration mode", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", { statusCode: 500, body: {} });
    cy.visit("/map");
    cy.get('[data-testid="map-calibration-toggle"]').click();
    cy.get('[data-testid="map-calibration-canvas"]').click("center");
    cy.contains(/x: \d+, y: \d+/).scrollIntoView().should("be.visible").invoke("text").then((text) => {
      const coordinates = text.match(/x: (\d+), y: (\d+)/);
      expect(coordinates).not.to.be.null;
      expect(Number(coordinates![1])).to.be.closeTo(200, 1);
      expect(Number(coordinates![2])).to.be.closeTo(300, 1);
    });
  });
});
