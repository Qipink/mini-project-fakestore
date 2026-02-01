// src/components/ProductPresentational.jsx
    
const ProductPresentational = ({ products, formData, onChange, onSubmit, onEdit, onDelete, isEditing }) => {
    return (
        <div className="p-4 max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold mb-6 text-center">FakeStore CRUD Manager</h1>

            {/* Form Section */}
            <form onSubmit={onSubmit} className="mb-10 bg-gray-100 p-6 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                        className="p-2 border rounded"
                        name="title" value={formData.title} onChange={onChange} placeholder="Product Title" required
                    />
                    <input
                        className="p-2 border rounded"
                        name="price" type="number" value={formData.price} onChange={onChange} placeholder="Price" required
                    />
                    <button type="submit" className={`p-2 rounded text-white font-bold ${isEditing ? 'bg-yellow-500' : 'bg-green-600'}`}>
                        {isEditing ? 'Update Product' : 'Add Product'}
                    </button>
                </div>
            </form>

            {/* List Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div key={product.id} className="border p-4 rounded-xl flex flex-col justify-between hover:shadow-lg transition">
                        <img src={product.image} alt={product.title} className="h-40 w-full object-contain mb-4" />
                        <h3 className="font-semibold text-sm h-12 overflow-hidden">{product.title}</h3>
                        <p className="text-blue-600 font-bold mt-2">${product.price}</p>
                        <div className="flex gap-2 mt-4">
                            <button onClick={() => onEdit(product)} className="flex-1 bg-blue-500 text-white text-xs py-2 rounded">Edit</button>
                            <button onClick={() => onDelete(product.id)} className="flex-1 bg-red-500 text-white text-xs py-2 rounded">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductPresentational;