<template>
    <div>
        <p>id: {{ id }}</p>
        <p>productName: {{ productName }}</p>
        <p>price: {{ price }}</p>
        <p>category: {{ category }}</p>
        <p>isStock: {{ isStock }}</p>
        <p>isStock: {{ isStock === true ? "yes" : "no"}}</p>
        <p>isStock: {{ isStock ? "yes" : "no"}}</p>
    </div>
</template>

<script>
export default {
    name: "ProductCard2",
    props: {
        id: Number,
        productName: String,
        price: Number,
        category: String,
        isStock: Boolean,
    }
}
</script>