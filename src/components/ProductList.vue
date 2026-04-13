<template>
    <ul v-if="products.length !== 0">
        <li 
            v-for="product in products" 
            :key="product.id"
        >
            <ProductCard1 :product="product"/>
        </li>
    </ul>
</template>

<script>
import ProductCard1 from './ProductCard1.vue';


export default {
    name: "ProductList",
    components: {
        ProductCard1,
    },
    props: {
        products: Array
    }
}
</script>