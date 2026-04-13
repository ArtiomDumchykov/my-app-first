<template>
    
    <div>

        <!-- <img :src="'./products/' + product.img" alt=product.productName"> -->
        <!-- <img :src="'./assets/products/' + product.img" alt="product.productName"> -->
        <!-- <img :src="product.img" alt="product.productName"> -->
    </div>
    <p>id: {{ product.id }}</p>
    <p>productName: {{ product.productName }}</p>
    <p>price: {{ product.price }}</p>
    <p>category: {{ product.category }}</p>
    <p>isStock: {{ product.isStock }}</p>
    <p>isStock: {{ product.isStock === true ? "yes" : "no"}}</p>
    <p>isStock: {{ product.isStock ? "yes" : "no"}}</p>

    
</template>

<script>
export default {
    name: "ProductCard",
    props: {
        product: Object
        // product: {
        //     type: Object,
        //     required: true
        // }
    }
}
</script>