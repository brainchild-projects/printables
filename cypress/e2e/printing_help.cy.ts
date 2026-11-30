/* eslint-disable cypress/unsafe-to-chain-command */

it('shows printing help for first time users and as necessary', () => {
  cy.visitAdditionFillTheBlanks();

  void cy.window().then((win: Cypress.AUTWindow) => {
    const printStub = cy.stub(win, 'print');
    const printButton = () => cy.findButton(/print\s+worksheet/i);

    printButton().click().then(() =>
      expect(printStub).not.to.be.called
    );
    cy.contains(/make sure to match/i);

    cy.findButton(/got\s+it/i).click().then(() =>
      expect(printStub).to.be.called
    );

    printButton().click().then(() =>
      expect(printStub).to.be.calledTwice
    );
  });
});
