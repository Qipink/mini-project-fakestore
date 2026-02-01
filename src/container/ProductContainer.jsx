// src/containers/ProductContainer.jsx
import { useState, useEffect } from 'react';
import * as api from '../services/api';
import ProductPresentational from '../components/ProductPresentational';

const ProductContainer = () => {
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({ title: '', price: '', image: 'https://i.pravatar.cc/150' });
    const [isEditing, setIsEditing] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const res = await api.getProducts();
        setProducts(res.data);
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isEditing) {
            await api.updateProduct(isEditing, formData);
            setProducts(products.map(p => p.id === isEditing ? { ...p, ...formData } : p));
            setIsEditing(null);
        } else {
            const res = await api.createProduct(formData);
            setProducts([res.data, ...products]); // Optimistic update
        }
        setFormData({ title: '', price: '', image: 'https://i.pravatar.cc/150' });
    };

    const handleEdit = (product) => {
        setIsEditing(product.id);
        setFormData({ title: product.title, price: product.price, image: product.image });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this product?")) {
            await api.deleteProduct(id);
            setProducts(products.filter(p => p.id !== id));
        }
    };

    return (
        <ProductPresentational
            products={products}
            formData={formData}
            isEditing={isEditing}
            onChange={handleInputChange}
            onSubmit={handleSubmit}
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
    );
};

export default ProductContainer;