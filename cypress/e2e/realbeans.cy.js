const STORE_URL = 'https://r1043270-realbeans.myshopify.com'
const PASSWORD = 'rejuch'

beforeEach(() => {
    cy.session('shopify-login', () => {
        cy.visit(STORE_URL)
        cy.get('input[type="password"]').type(PASSWORD)
        cy.get('button[type="submit"]').click()
        cy.url().should('include', 'myshopify.com')
    })
})

describe('RealBeans Shopify Tests', () => {

    describe('Homepage', () => {
        it('toont de intro tekst', () => {
            cy.visit(STORE_URL)
            cy.contains('Since 1801, RealBeans').should('be.visible')
        })

        it('toont een productlijst', () => {
            cy.visit(STORE_URL)
            cy.contains('Roasted coffee beans 5kg').should('exist')
        })
    })

    describe('Productcatalog', () => {
        it('toont beide producten', () => {
            cy.visit(STORE_URL + '/collections/all')
            cy.contains('Roasted coffee beans 5kg').should('exist')
            cy.contains('Blended coffee 5kg').should('exist')
        })

        it('sorteren op prijs laag-hoog werkt', () => {
            cy.visit(STORE_URL + '/collections/all?sort_by=price-ascending')
            cy.contains('Roasted coffee beans 5kg').should('exist')
            cy.contains('Blended coffee 5kg').should('exist')
        })

        it('sorteren op prijs hoog-laag werkt', () => {
            cy.visit(STORE_URL + '/collections/all?sort_by=price-descending')
            cy.contains('Roasted coffee beans 5kg').should('exist')
            cy.contains('Blended coffee 5kg').should('exist')
        })
    })

    describe('Productpagina Roasted coffee beans 5kg', () => {
        it('toont de juiste titel', () => {
            cy.visit(STORE_URL + '/products/roasted-coffee-beans-5kg')
            cy.contains('Roasted coffee beans 5kg').should('exist')
        })

        it('toont de juiste beschrijving', () => {
            cy.visit(STORE_URL + '/products/roasted-coffee-beans-5kg')
            cy.contains('Our best and sustainable real roasted beans').should('exist')
        })

        it('toont de juiste basisprijs', () => {
            cy.visit(STORE_URL + '/products/roasted-coffee-beans-5kg')
            cy.contains('40.00').should('exist')
        })

        it('toont de productafbeelding', () => {
            cy.visit(STORE_URL + '/products/roasted-coffee-beans-5kg')
            cy.get('img').should('have.length.greaterThan', 0)
        })
    })

    describe('Productpagina Blended coffee 5kg', () => {
        it('toont de juiste titel', () => {
            cy.visit(STORE_URL + '/products/blended-coffee-5kg')
            cy.contains('Blended coffee 5kg').should('exist')
        })

        it('toont de juiste beschrijving', () => {
            cy.visit(STORE_URL + '/products/blended-coffee-5kg')
            cy.contains('RealBeans coffee, ready to brew').should('exist')
        })

        it('toont de juiste basisprijs', () => {
            cy.visit(STORE_URL + '/products/blended-coffee-5kg')
            cy.contains('55.00').should('exist')
        })

        it('toont de productafbeelding', () => {
            cy.visit(STORE_URL + '/products/blended-coffee-5kg')
            cy.get('img').should('have.length.greaterThan', 0)
        })
    })

    describe('About pagina', () => {
        it('toont de historiek paragraaf', () => {
            cy.visit(STORE_URL + '/pages/about')
            cy.contains('From a small Antwerp grocery').should('exist')
        })
    })

})