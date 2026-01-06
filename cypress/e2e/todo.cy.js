describe("Todo - Kitchen Sink", () => {
  beforeEach(() => {
    cy.visit("/todo");
  });

  it("CT01 - Adicionar um item no Todo", () => {
    cy.get(".new-todo").type("Comprar pão{enter}");
    cy.contains(".todo-list li", "Comprar pão").should("be.visible");
  });

  it("CT04/CT05 - Filtrar Active e Completed", () => {
    cy.get(".new-todo").type("Item A{enter}");
    cy.get(".new-todo").type("Item B{enter}");

    // marca Item A como concluído
    cy.contains("Item A").parent().find(".toggle").click();

    cy.contains("Active").click();
    cy.contains("Item B").should("be.visible");
    cy.contains("Item A").should("not.exist");

    cy.contains("Completed").click();
    cy.contains("Item A").should("be.visible");
  });

  it("CT07 - Clear completed remove itens concluídos", () => {
    cy.get(".new-todo").type("Apagar depois{enter}");
    cy.contains("Apagar depois").parent().find(".toggle").click();

    cy.contains("Clear completed").click();
    cy.contains("Apagar depois").should("not.exist");
  });
});
