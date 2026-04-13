
<template>
    <div>
        <h3>ProductContainer</h3>

        <ProductList :products="products"/>
    </div>

</template>

<script>
import ProductList from './ProductList/ProductList.vue';


const products = [
    // { id, productName, price, category },
    
    // { id: 1, productName: 'apple',  price: 4, category: 'fruit',     isStock: true, img: "https://img.freepik.com/free-psd/fresh-red-apple-with-single-green-leaf-stem-sits-isolated-against-solid-black-background_84443-59661.jpg?semt=ais_hybrid&w=740&q=80"  },
//     { id: 1, productName: 'apple',  price: 4, category: 'fruit',     isStock: true, img: "apple.avif"  },
//     { id: 2, productName: 'banana', price: 7, category: 'fruit',     isStock: false, img: "apple.avif" },
//     { id: 3, productName: 'orange', price: 9, category: 'fruit',     isStock: false, img: "apple.avif" },
//     { id: 4, productName: 'potato', price: 5, category: 'vegetable', isStock: true, img: "apple.avif"  },
//     { id: 5, productName: 'tomato', price: 6, category: 'vegetable', isStock: true, img: "apple.avif"  },
// ];
    { id: 1, productName: 'apple',  price: 4, category: 'fruit',     isStock: true, img: "http://localhost:8080/products/apple.avif"  },
    { id: 2, productName: 'banana', price: 7, category: 'fruit',     isStock: false, img: "http://localhost:8080/products/apple.avif" },
    { id: 3, productName: 'orange', price: 9, category: 'fruit',     isStock: false, img: "http://localhost:8080/products/apple.avif" },
    { id: 4, productName: 'potato', price: 5, category: 'vegetable', isStock: true, img: "http://localhost:8080/products/apple.avif"  },
    { id: 5, productName: 'tomato', price: 6, category: 'vegetable', isStock: true, img: "http://localhost:8080/products/apple.avif"  },
];

// products.length = 0;

export default {
    name: "ProductContainer",
    components: {
        ProductList
    },
    data() {
        return {
            products,
            // products: [
            //     { id: 1, productName: 'apple',  price: 4, category: 'fruit',     isStock: true  },
            //     { id: 2, productName: 'banana', price: 7, category: 'fruit',     isStock: false },
            //     { id: 3, productName: 'orange', price: 9, category: 'fruit',     isStock: false },
            //     { id: 4, productName: 'potato', price: 5, category: 'vegetable', isStock: true  },
            //     { id: 5, productName: 'tomato', price: 6, category: 'vegetable', isStock: true  },
            // ]
        }
    }
}
</script>