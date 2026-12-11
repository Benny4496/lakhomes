import Container from '../components/common/Container.jsx'
import ProductCard from '../components/cards/ProductCard.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import { products } from '../data/products.js'

function CollectionsSection() {
  return (
    <section className="section section--light" id="collections">
      <Container>
        <div className="section-heading-row">
          <SectionHeading
            title="Door inspiration"
            description="Browse a selection of illustrative sample visuals. Ask Lak Home to confirm product details and availability."
          />
          <span className="collection-note">Sample imagery · not confirmed inventory</span>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </Container>
    </section>
  )
}

export default CollectionsSection
