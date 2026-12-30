import { parseBookingLink } from '../../src/services/bookingLink';

describe('Room booking', () => {
  it('opens booking from the navigation bar and stops scanning when leaving', () => {
    cy.intercept('GET', '**/rest/v1/tour_stops*', { statusCode: 500, body: {} });
    cy.visit('/');
    cy.clearLocalStorage();
    cy.reload();
    cy.contains('[role="tab"]', 'Book').click().should('have.attr', 'aria-selected', 'true');
    cy.location('pathname').should('equal', '/book');
    cy.get('[data-testid="booking-scan-button"]').click();
    cy.contains('[role="tab"]', 'Map').click();
    cy.contains('[role="tab"]', 'Book').click();
    cy.get('[data-testid="booking-scan-button"]').should('be.visible');
    cy.contains('[role="tab"]', 'Tour').click();
    cy.get('[data-testid="home-language-nl"]').click();
    cy.contains('[role="tab"]', 'Boeken').click();
    cy.get('[data-testid="booking-scan-button"]').should('contain', 'QR-code scannen');
  });

  it('opens booking from the home and map screens', () => {
    cy.intercept('GET', '**/rest/v1/tour_stops*', { statusCode: 500, body: {} });
    cy.visit('/');
    cy.get('[data-testid="book-open-button"]').click();
    cy.location('pathname').should('equal', '/book');
    cy.visit('/map');
    cy.get('[data-testid="map-book-open-button"]').click();
    cy.location('pathname').should('equal', '/book');
  });

  it('shows both options and opens the UCLL booking page', () => {
    cy.visit('/book', {
      onBeforeLoad: (window) => {
        cy.stub(window, 'open').as('open');
      },
    });
    cy.contains('Book a room on the UCLL booking system.').should('be.visible');
    cy.get('[data-testid="booking-scan-button"]').should('be.visible');
    cy.get('[data-testid="booking-open-button"]').click();
    cy.get('@open').should('have.been.calledOnce');
    cy.get('@open').should('have.been.calledWith', 'https://rooster.ucll.be/freemeetingtime/find?continue');
  });

  it('accepts only HTTPS UCLL domains and reads the room', () => {
    expect(parseBookingLink(' https://rooster.ucll.be/freemeetingtime/overview?rooms=B012 ')).to.deep.equal({
      url: 'https://rooster.ucll.be/freemeetingtime/overview?rooms=B012',
      room: 'B012',
    });
    expect(parseBookingLink('https://ucll.be/')).to.deep.equal({ url: 'https://ucll.be/', room: null });
    for (const raw of ['not a url', 'http://ucll.be/', 'https://ucll.be.example.com/', 'https://fakeucll.be/']) {
      expect(parseBookingLink(raw), raw).to.equal(null);
    }
  });

  it('updates only a past start to the next local half hour', () => {
    const clock = Cypress.sinon.stub(Date, 'now').returns(new Date(2026, 11, 28, 23, 45).getTime());
    try {
      const parsed = parseBookingLink('https://rooster.ucll.be/freemeetingtime/overview?campus=CON&rooms=B012&duration=30&start=2026-12-28T18:30:00');
      expect(parsed?.room).to.equal('B012');
      const url = new URL(parsed!.url);
      expect(url.searchParams.get('start')).to.equal('2026-12-29T00:00:00');
      expect(url.searchParams.get('campus')).to.equal('CON');
      expect(url.searchParams.get('duration')).to.equal('30');
      expect(new URL(parseBookingLink('https://ucll.be/?start=2000-01-01T10:00')!.url).searchParams.get('start')).to.equal('2026-12-29T00:00');
      expect(new URL(parseBookingLink('https://ucll.be/?start=2000-01-01T10:00:00.123')!.url).searchParams.get('start')).to.equal('2026-12-29T00:00:00.000');
      expect(new URL(parseBookingLink('https://ucll.be/?start=2000-01-01')!.url).searchParams.get('start')).to.equal('2026-12-29T00:00:00');
      const utcNext = new Date(Math.floor(Date.now() / 1800000) * 1800000 + 1800000).toISOString().replace('.000Z', 'Z');
      expect(new URL(parseBookingLink('https://ucll.be/?start=2000-01-01T10:00:00Z')!.url).searchParams.get('start')).to.equal(utcNext);
      expect(parseBookingLink('https://ucll.be/?start=2026-12-30T12:00:00')?.url).to.contain('start=2026-12-30T12:00:00');
      expect(parseBookingLink('https://ucll.be/?start=invalid')?.url).to.contain('start=invalid');
    } finally {
      clock.restore();
    }
  });
});
