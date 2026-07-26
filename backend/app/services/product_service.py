from app.models.product import Product

def getproducts(product_id=None):
    if product_id is not None:
        products = Product.query.get(product_id)
    else:
        products = Product.query.all()
    return products

def get_product_by_id(product_id):
    return Product.query.filter_by(product_id=product_id).first()