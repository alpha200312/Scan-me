from flask import Blueprint,jsonify,request


from app.services.product_service import getproducts, get_product_by_id

product_bp=Blueprint("product",__name__,url_prefix="/api/v1/products")

@product_bp.route("/")
def home():
    return {
        "message":"welcome to ScanMe  Backend",
        "status":"Running"
    }
    
    
@product_bp.route("/<int:product_id>",methods=["GET"])
def get_product(product_id):
    product = get_product_by_id(product_id)
    if product:
        return jsonify({
            "success": False,
            "message": "Product not found"
        }), 404
    else:
        return {"message": "Product not found"}, 404

  
    
