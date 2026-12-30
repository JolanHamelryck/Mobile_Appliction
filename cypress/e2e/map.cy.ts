describe("Campus map", () => {
  beforeEach(() => {
    cy.viewport(390, 844);
  });

  it("shows the entrance, cafeteria, nearby study space and bookable rooms on their floors", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", { statusCode: 500, body: {} });
    cy.visit("/map");
    cy.clearLocalStorage();
    cy.reload();

    cy.get('[data-testid="map-calibration-toggle"]').should("not.exist");
    cy.get('[data-testid="map-pin-entrance"]').should("be.visible");
    cy.get('[data-testid="map-pin-cafeteria"]').should("not.exist");
    cy.contains("Bookable").should("not.exist");

    cy.get('[data-testid="floor-selector-1"]').click();
    cy.get('[data-testid="map-pin-entrance"]').should("not.exist");
    cy.get('[data-testid="map-pin-find-your-study-spot"]').should("be.visible").then(($study) => {
      const study = $study[0].getBoundingClientRect();
      cy.get('[data-testid="map-pin-cafeteria"]').should("be.visible").then(($cafeteria) => {
        const cafeteria = $cafeteria[0].getBoundingClientRect();
        expect(Math.abs(study.top - cafeteria.top)).to.be.lessThan(2);
        expect(study.right).to.be.lessThan(cafeteria.left);
      });
    });
    cy.contains("Bookable").should("be.visible");
    cy.get('[data-testid="map-pin-cafeteria"]').click();
    cy.contains("Floor 1").should("be.visible");
    cy.get('[data-testid="map-stop-sheet-close-button"]').click();

    cy.get('[data-testid="floor-selector-2"]').click();
    cy.get('[data-testid="map-pin-library"]').should("be.visible");
    cy.get('[data-testid="map-pin-student-services"]').should("be.visible").then(($workspace) => {
      const workspace = $workspace[0].getBoundingClientRect();
      cy.contains("Bookable rooms").should("be.visible").then(($label) => {
        const label = $label[0].getBoundingClientRect();
        expect(Math.abs((workspace.left + workspace.right) / 2 - (label.left + label.right) / 2)).to.be.lessThan(2);
        expect(label.bottom).to.be.lessThan(workspace.top);
      });
    });
    cy.get('[data-testid="map-pin-cafeteria"]').should("not.exist");
    cy.get("svg text").filter(':contains("Bookable")').should("have.length", 1);
  });

  it("keeps the floor plan visible when a floor has no tour stops", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", {
      statusCode: 200,
      body: [{
        id: "stub-entrance",
        order: 1,
        title: "Entrance",
        description: "Welcome.",
        category: "Arrival",
        building: "Campus Proximus",
        floor: 0,
        map_x: 200,
        map_y: 490,
        image_url: "",
        student_tip: "Start here.",
      }],
    });
    cy.visit("/map");
    cy.clearLocalStorage();
    cy.reload();

    cy.get('[data-testid="floor-selector-1"]').click();
    cy.contains("Bookable").should("be.visible");
    cy.contains("No stops on this floor").should("be.visible");
    cy.get('[data-testid^="map-pin-"]').should("not.exist");
  });

  it("adapts old sample positions from Supabase without changing custom positions", () => {
    const stop = (id: string, order: number, floor: number, map_x: number, map_y: number) => ({
      id, order, title: id, description: "Test stop", category: "Test",
      building: "Campus Proximus", floor, map_x, map_y, image_url: "", student_tip: "Test",
    });
    cy.intercept("GET", "**/rest/v1/tour_stops*", {
      statusCode: 200,
      body: [
        stop("entrance", 1, 0, 200, 560),
        stop("find-your-study-spot", 3, 1, 130, 210),
        stop("cafeteria", 4, 0, 310, 360),
        stop("library", 2, 0, 123, 234),
      ],
    });
    cy.visit("/map");
    cy.clearLocalStorage();
    cy.reload();

    cy.get('[data-testid="map-pin-entrance"]').should(($pin) => {
      expect($pin[0].style.top).to.equal("81.6667%");
    });
    cy.get('[data-testid="map-pin-cafeteria"]').should("not.exist");
    cy.get('[data-testid="map-pin-library"]').should(($pin) => {
      expect($pin[0].style.left).to.equal("30.75%");
      expect($pin[0].style.top).to.equal("39%");
    });
    cy.get('[data-testid="floor-selector-1"]').click();
    cy.get('[data-testid="map-pin-cafeteria"]').should("be.visible");
    cy.get('[data-testid="map-pin-find-your-study-spot"]').should(($pin) => {
      expect($pin[0].style.left).to.equal("24%");
    });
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

});
