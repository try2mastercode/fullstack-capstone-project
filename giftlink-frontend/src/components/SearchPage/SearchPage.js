import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import {urlConfig} from '../../config';
import './SearchPage.css';

function SearchPage() {

    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState('');
    const [condition, setCondition] = useState('');
    const [ageRange, setAgeRange] = useState(6);
    const [searchResults, setSearchResults] = useState([]);
    const categories = ['Living', 'Living Room', 'Bedroom', 'Bathroom', 'Kitchen', 'Office', 'Office Furniture'];
    const conditions = ['New', 'Like New', 'Older'];

    useEffect(() => {
        // fetch all products
        const fetchProducts = async () => {
            try {
                let url = `${urlConfig.backendUrl}/api/gifts`
                console.log(url)
                const response = await fetch(url);
                if (!response.ok) {
                    //something went wrong
                    throw new Error(`HTTP error; ${response.status}`)
                }
                const data = await response.json();
                setSearchResults(data);
            } catch (error) {
                console.log('Fetch error: ' + error.message);
            }
        };

        fetchProducts();
    }, []);


    const handleSearch = async (e) => {
        e.preventDefault();
        const params = new URLSearchParams({ name: searchQuery, age_years: ageRange, category, condition });
        try {
            const response = await fetch(`${urlConfig.backendUrl}/api/search?${params}`);
            if (!response.ok) {
                throw new Error(`HTTP error; ${response.status}`);
            }
            setSearchResults(await response.json());
        } catch (error) {
            console.log('Search error: ' + error.message);
        }
    };

    const navigate = useNavigate();

    const goToDetailsPage = (productId) => {
        navigate(`/app/product/${productId}`);
    };




    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="filter-section mb-3 p-3 border rounded">
                        <h5>Filters</h5>
                        <div className="d-flex flex-column">
                            <label htmlFor="category">Category</label>
                            <select id="category" className="form-control dropdown-filter" value={category}
                                onChange={(e) => setCategory(e.target.value)}>
                                <option value="">All</option>
                                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>

                            <label htmlFor="condition">Condition</label>
                            <select id="condition" className="form-control dropdown-filter" value={condition}
                                onChange={(e) => setCondition(e.target.value)}>
                                <option value="">All</option>
                                {conditions.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>

                            <label htmlFor="ageRange">Up to {ageRange} years</label>
                            <input id="ageRange" type="range" className="form-range age-range-slider" min="1" max="10"
                                value={ageRange} onChange={(e) => setAgeRange(Number(e.target.value))} />
                        </div>
                    </div>

                    <form onSubmit={handleSearch}>
                        <input type="text" className="form-control search-input" placeholder="Search for items..."
                            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                        <button type="submit" className="btn btn-primary search-button">Search</button>
                    </form>

                    <div className="search-results">
                        {searchResults.length > 0 ? (
                            searchResults.map((gift) => (
                                <div key={gift.id} className="card mb-3 search-results-card">
                                    <img src={gift.image} alt={gift.name} />
                                    <div className="card-body">
                                        <h5 className="card-title">{gift.name}</h5>
                                        <p className="card-text">{gift.category} | {gift.condition} | {gift.age_years} years</p>
                                        <p className="card-text">{gift.description.slice(0, 100)}...</p>
                                        <button className="btn btn-primary" onClick={() => goToDetailsPage(gift.id)}>
                                            View More
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="alert alert-info" role="alert">
                                No products found. Please revise your filters.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SearchPage;
