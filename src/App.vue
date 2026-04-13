<template>
    <div>
        <h1>Hello world!!</h1>
        <hr>
        <br>

        <!-- <div>
            <p>id: {{ products[0].id }}</p>
            <p>productName: {{ products[0].productName }}</p>
            <p>price: {{ products[0].price }}</p>
            <p>category: {{ products[0].category }}</p>
            <p>isStock: {{ products[0].isStock }}</p>
            <p>isStock: {{ products[0].isStock === true ? "yes" : "no"}}</p>
            <p>isStock: {{ products[0].isStock ? "yes" : "no"}}</p>
        </div>
        <div>
            <p>id: {{ products[1].id }}</p>
            <p>productName: {{ products[1].productName }}</p>
            <p>price: {{ products[1].price }}</p>
            <p>category: {{ products[1].category }}</p>
            <p>isStock: {{ products[1].isStock }}</p>
            <p>isStock: {{ products[1].isStock === true ? "yes" : "no"}}</p>
            <p>isStock: {{ products[1].isStock ? "yes" : "no"}}</p>
        </div> -->


        <!-- <div>
            <h3>Products List</h3>

            <div 
                v-if="products.length !== 0"
                v-for="(product, productIndex) in products" 
                :key="product.id"
            >
                <p>id: {{ product.id }}</p>
                <p>productName: {{ product.productName }}</p>
                <p>price: {{ product.price }}</p>
                <p>category: {{ product.category }}</p>
                <p>isStock: {{ product.isStock }}</p>
                <p>isStock: {{ product.isStock === true ? "yes" : "no"}}</p>
                <p>isStock: {{ product.isStock ? "yes" : "no"}}</p>
            </div>
            <p v-else>empty</p>
        </div> -->

        <hr>
        <br>

        <!-- <ProductCard1 :product="products[0]"/>
        <ProductCard1 :product="products[1]"/>
        <ProductCard1 :product="products[2]"/>
        <ProductCard1 :product="products[3]"/>
        <ProductCard1 :product="products[4]"/> -->

        <hr>
        <br>

        <!-- <div>
            <h3>Products List</h3>
        
            <ProductCard1 
                v-if="products.length !== 0"  
                v-for="(product, productIndex) in products" 
                :key="product.id"
                :product="product"
            />    
          
            <p v-else>empty</p>
        </div>
        <div>
            <h3>Products List 2</h3>

          
                
           
            <ProductCard2 
                v-if="products.length !== 0"  
                v-for="product in products" 
                :key="product.id"
                
                :id="product.id"
                :productName="product.productName"
                :price="product.price"
                :category="product.category"
                :isStock="product.isStock"
            />    
          
            <p v-else>empty</p>
        </div> -->


        <!-- <hr>
        <br> -->

        <!-- <ProductList :products="products"/>
        <ProductList2 :products="products"/> -->

        <ProductsContainer />

        <hr>
        <br>
        <img src="./assets/logo.png" alt="logo">
        <img :src="logoImg" alt="logo2">

    </div>
</template>

<script>
import ProductCard1 from './components/ProductCard1.vue';
import ProductCard2 from './components/ProductCard2.vue';
import ProductList from './components/ProductList.vue';
import ProductList2 from './components/ProductList2.vue';
import ProductsContainer from './components/ProductsContainer/ProductsContainer.vue';


import logoImg from './assets/logo.png'
console.log("[INFO] - img logo", logoImg)

const products = [
    // { id, productName, price, category },
    { id: 1, productName: 'apple',  price: 4, category: 'fruit',     isStock: true  },
    { id: 2, productName: 'banana', price: 7, category: 'fruit',     isStock: false },
    { id: 3, productName: 'orange', price: 9, category: 'fruit',     isStock: false },
    { id: 4, productName: 'potato', price: 5, category: 'vegetable', isStock: true  },
    { id: 5, productName: 'tomato', price: 6, category: 'vegetable', isStock: true  },
];

// products.length = 0;

// for (const product of products) {
//     console.log(product)
// }


export default {
    name: "App",
    components: {
        ProductCard1,
        ProductCard2,

        ProductList,
        ProductList2,


        ProductsContainer
    },
    data() {
        return {
            //key: value,
            // products: products,
            products,
            // products: [
            //     { id: 1, productName: 'apple',  price: 4, category: 'fruit',     isStock: true  },
            //     { id: 2, productName: 'banana', price: 7, category: 'fruit',     isStock: false },
            //     { id: 3, productName: 'orange', price: 9, category: 'fruit',     isStock: false },
            //     { id: 4, productName: 'potato', price: 5, category: 'vegetable', isStock: true  },
            //     { id: 5, productName: 'tomato', price: 6, category: 'vegetable', isStock: true  },
            // ]
            logoImg
        }
    }
}
</script>

<style>

</style>
