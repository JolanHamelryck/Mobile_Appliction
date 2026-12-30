describe('Appearance and profile settings', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/rest/v1/tour_stops*', { statusCode: 500, body: {} });
  });

  it('applies Dutch and dark mode across screens', () => {
    cy.visit('/profile');
    cy.get('[data-testid="profile-language-button"]').click();
    cy.get('[data-testid="language-option-nl"]').click();
    cy.visit('/profile');
    cy.get('[data-testid="dark-mode-switch"]').click();
    cy.contains('Jouw plek').scrollIntoView().should('be.visible');
    cy.contains('[role="tab"]', 'Kaart').click();
    cy.contains('Campuskaart')
      .should('be.visible')
      .and('have.css', 'color', 'rgb(244, 244, 246)');
  });

  it('switches the welcome screen between Dutch and English immediately', () => {
    cy.visit('/');
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="home-language-nl"]').click();
    cy.contains('Welkom bij UCLL').should('be.visible');
    cy.get('[data-testid="home-language-en"]').click();
    cy.contains('Welcome to UCLL').should('be.visible');
  });

  it('shows common login errors in Dutch', () => {
    cy.intercept('POST', '**/auth/v1/token*', {
      statusCode: 400,
      body: { code: 'invalid_credentials', message: 'Invalid login credentials' },
    });
    cy.visit('/');
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="home-language-nl"]').click();
    cy.visit('/login');
    cy.get('[data-testid="email-input"]').type('student@example.com');
    cy.get('[data-testid="password-input"]').type('not-a-real-password');
    cy.get('[data-testid="login-button"]').click();
    cy.contains(/Controleer je e-mailadres en wachtwoord|Inloggen is niet ingesteld/).should('be.visible');
  });

  it('saves a favourite stop and opens it from the profile', () => {
    cy.visit('/');
    cy.contains('Start the tour').click();
    cy.get('[data-testid="tour-favourite-button"]').click();
    cy.visit('/profile');
    cy.get('[data-testid="profile-favourites-button"]').click();
    cy.get('[data-testid="profile-favourite-entrance"]').click();
    cy.contains('Stop 1 of 6').scrollIntoView().should('be.visible');
  });

  it('lets you choose a language from the profile', () => {
    cy.visit('/profile');
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="profile-language-button"]').click();
    cy.get('[data-testid="language-option-nl"]').click();
    cy.get('[data-testid="language-option-nl"]').should('have.attr', 'aria-checked', 'true');
    cy.get('[data-testid="language-option-en"]').click();
    cy.get('[data-testid="language-option-en"]').should('have.attr', 'aria-checked', 'true');
    cy.get('[data-testid="language-back-button"]').click();
    cy.get('[data-testid="profile-language-button"]').should('contain', 'English');
  });

  it('lays out the login button and booking row consistently and opens their pages', () => {
    cy.viewport(390, 844);
    cy.visit('/profile');
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="profile-login-button"]')
      .should('have.css', 'display', 'flex')
      .and('have.css', 'flex-direction', 'row')
      .and('have.css', 'justify-content', 'center')
      .click();
    cy.location('pathname').should('equal', '/login');

    cy.visit('/profile');
    cy.get('[data-testid="profile-language-button"]').then(($row) => {
      const width = $row[0].getBoundingClientRect().width;
      cy.get('[data-testid="profile-book-button"]')
        .should('have.css', 'display', 'flex')
        .and('have.css', 'flex-direction', 'row')
        .should(($book) => {
          expect($book[0].getBoundingClientRect().width).to.be.closeTo(width, 1);
        })
        .click();
    });
    cy.location('pathname').should('equal', '/book');
  });

  it('removes a favourite and shows the empty state', () => {
    cy.visit('/');
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="start-tour-button"]').click();
    cy.get('[data-testid="favourite-toggle-entrance"]').click();
    cy.visit('/profile');
    cy.get('[data-testid="profile-favourites-button"]').should('contain', '1').click();
    cy.get('[data-testid="favourite-toggle-entrance"]').click();
    cy.contains('Tap the heart on a tour stop to save it here.').should('be.visible');
  });

  it('opens the help page and expands its FAQ', () => {
    cy.visit('/profile');
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="profile-help-button"]').click();
    cy.contains('How the tour works').should('be.visible');
    cy.get('[data-testid="help-faq-0"]').click();
    cy.contains('Explore campus stops in order').should('be.visible');
    cy.get('[data-testid="help-faq-3"]').click();
    cy.contains('The map is schematic and is not drawn to scale.').should('be.visible');
    cy.get('[data-testid="help-website-button"]').should('be.visible');
  });

  it('closes profile sub-pages on back instead of stacking new ones', () => {
    cy.visit('/profile');
    for (const page of ['help', 'help', 'language', 'favourites']) {
      cy.get(`[data-testid="profile-${page}-button"]`).click();
      cy.get(`[data-testid="${page}-back-button"]`).click();
      cy.get(`[data-testid="${page}-back-button"]`).should('not.exist');
      cy.location('pathname').should('equal', '/profile');
    }
  });

  it('persists dark mode and keeps card text readable in both themes', () => {
    const luminance = (color: string) => {
      const channels = color.match(/\d+/g)!.slice(0, 3).map((value) => {
        const channel = Number(value) / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    };
    const checkCardContrast = () => {
      cy.get('[data-testid="profile-story-card"]').should(($card) => {
        const background = luminance(getComputedStyle($card[0]).backgroundColor);
        const text = Array.from($card[0].querySelectorAll('*'))
          .find((element) => element.textContent === 'Your campus story');
        expect(text).not.to.be.null;
        const foreground = luminance(getComputedStyle(text!).color);
        const contrast = (Math.max(background, foreground) + 0.05) /
          (Math.min(background, foreground) + 0.05);
        expect(contrast).to.be.at.least(4.5);
      });
    };
    const checkSwitchContrast = () => {
      cy.get('[data-testid="profile-screen"]').then(($screen) => {
        const background = luminance(getComputedStyle($screen[0]).backgroundColor);
        cy.get('[data-testid="dark-mode-switch"]').should(($switch) => {
          const track = luminance(getComputedStyle($switch[0]).backgroundColor);
          const thumb = luminance(getComputedStyle($switch[0].children[0]).backgroundColor);
          const contrast = (a: number, b: number) =>
            (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
          expect(contrast(track, background)).to.be.at.least(3);
          expect(contrast(thumb, track)).to.be.at.least(3);
          const trackBounds = $switch[0].getBoundingClientRect();
          const thumbBounds = $switch[0].children[0].getBoundingClientRect();
          expect(thumbBounds.left).to.be.greaterThan(trackBounds.left);
          expect(thumbBounds.right).to.be.lessThan(trackBounds.right);
          expect(thumbBounds.top).to.be.greaterThan(trackBounds.top);
          expect(thumbBounds.bottom).to.be.lessThan(trackBounds.bottom);
        });
      });
    };

    cy.visit('/profile');
    cy.clearLocalStorage();
    cy.reload();
    cy.get('[data-testid="profile-screen"]').should('have.css', 'background-color').then((light) => {
      checkCardContrast();
      checkSwitchContrast();
      cy.get('[data-testid="dark-mode-switch"]').should('have.attr', 'aria-checked', 'false').click();
      cy.get('[data-testid="dark-mode-switch"]').should('have.attr', 'aria-checked', 'true');
      cy.get('[data-testid="profile-screen"]').should('have.css', 'background-color').and('not.equal', light).then((dark) => {
        checkCardContrast();
        checkSwitchContrast();
        cy.reload();
        cy.get('[data-testid="profile-screen"]').should('have.css', 'background-color', dark);
        checkCardContrast();
        checkSwitchContrast();
      });
    });
  });
});
