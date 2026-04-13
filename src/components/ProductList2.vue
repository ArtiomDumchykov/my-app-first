<template>
    <ul v-if="products.length !== 0">

        <ProductCard1  
            v-for="product in products" 
            :key="product.id" 
            :product="product"
        />

    </ul>
</template>

<script>
import ProductCard3 from './ProductCard3.vue';


export default {
    name: "ProductList2",
    components: {
        ProductCard3,
    },
    props: {
        products: Array
    }
}
</script>