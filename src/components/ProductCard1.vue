<template>
    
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
    name: "ProductCard1",
    props: {
        product: Object
        // product: {
        //     type: Object,
        //     required: true
        // }
    }
}
</script>