<template>
    <ul v-if="products.length !== 0">
        <li 
            v-for="product in products" 
            :key="product.id"
        >
            <ProductCard :product="product"/>
        </li>
    </ul>
    <p v-else>empty</p>
</template>

<script>
import ProductCard from '../ProductCard/ProductCard.vue';

export default {
    name: "ProductList",
    components: {
        ProductCard,
    },
    props: {
        products: Array
    }
}
</script>