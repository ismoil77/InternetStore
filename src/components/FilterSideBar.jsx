import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API from '../utils/config'

const FilterSidebar = () => {
  // Состояния для управления раскрытием секций
  const [expandedCategories, setExpandedCategories] = useState(true);
  const [expandedBrands, setExpandedBrands] = useState(true);
  const [expandedFeatures, setExpandedFeatures] = useState(true);
  const [expandedPrice, setExpandedPrice] = useState(true);
  const [expandedCondition, setExpandedCondition] = useState(true);
  const [expandedRatings, setExpandedRatings] = useState(true);

  // Данные
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Фильтры
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 99999 });
  const [condition, setCondition] = useState('Any');
  const [selectedRatings, setSelectedRatings] = useState([]);

  // Загрузка данных
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Получаем категории
        const categoryRes = await API.get('/Category/get-categories');
        setCategories(categoryRes.data.data || []);
			
			
        // Получаем подкатегории
        const subCategoryRes = await API.get('/SubCategory/get-sub-category');
        setSubCategories(subCategoryRes.data.data || []);

        // Получаем бренды
        const brandRes = await API.get('/Brand/get-brands');
        setBrands(brandRes.data.data || []);
      } catch (err) {
        setError('Failed to load filter data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  // Обработчики выбора
  const handleBrandChange = (brandId) => {
    setSelectedBrands(prev =>
      prev.includes(brandId)
        ? prev.filter(id => id !== brandId)
        : [...prev, brandId]
    );
  };

  const handleFeatureChange = (feature) => {
    setSelectedFeatures(prev =>
      prev.includes(feature)
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const handleRatingChange = (rating) => {
    setSelectedRatings(prev =>
      prev.includes(rating)
        ? prev.filter(r => r !== rating)
        : [...prev, rating]
    );
  };

  const handleApply = () => {
    console.log({
      category: selectedCategory,
      subCategory: selectedSubCategory,
      brands: selectedBrands,
      features: selectedFeatures,
      priceRange,
      condition,
      ratings: selectedRatings,
    });
  };

  // Показываем загрузку
  if (loading) {
    return (
      <div style={{
        width: '300px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px',
        margin: '20px auto',
        backgroundColor: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}>
        <p>Loading filters...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        width: '300px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px',
        margin: '20px auto',
        backgroundColor: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}>
        <p style={{ color: 'red' }}>{error}</p>
      </div>
    );
  }

  return (
    <div
	 className='dark:bg-slate-900 dark:text-white'
      style={{
        width: '300px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px',
        margin: '20px auto',
        backgroundColor: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        maxHeight: '80vh',
        overflowY: 'auto',
      }}
    >
      {/* Category */}
      <div className='dark:bg-slate-900 dark:text-white' style={{ marginBottom: '24px' }}>
			
        <button
          style={{
            width: '100%',
            textAlign: 'left',
            background: 'none',
            border: 'none',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          onClick={() => setExpandedCategories(!expandedCategories)}
        >
          Category
          <span style={{ transform: expandedCategories ? 'rotate(180deg)' : 'rotate(0)' }}>
            ▼
          </span>
        </button>

        {expandedCategories && (
          <div style={{ marginTop: '8px' }}>
            <div
              style={{
                color: '#e74c3c',
                fontSize: '14px',
                cursor: 'pointer',
                marginBottom: '8px',
              }}
              onClick={() => setSelectedCategory('All products')}
            >
              All products
            </div>
            {categories.map((cat) => (
              <div
				  className='dark:bg-slate-900 dark:text-white'
                key={cat.id}
                style={{
                  fontSize: '14px',
                  cursor: 'pointer',
                  marginBottom: '8px',
                }}
                onClick={() => setSelectedCategory(cat.categoryName)}
              >
                {cat.categoryName}
              </div>
            ))}
            <div
              style={{
                color: '#e74c3c',
                fontSize: '14px',
                cursor: 'pointer',
                marginTop: '8px',
              }}
              onClick={() => setExpandedCategories(false)}
            >
              See all
            </div>
          </div>
        )}
      </div>

      {/* Subcategory */}
      {selectedCategory && (
        <div className='dark:bg-slate-900 dark:text-white' style={{ marginBottom: '24px' }}>
          <button
            style={{
              width: '100%',
              textAlign: 'left',
              background: 'none',
              border: 'none',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
            onClick={() => setExpandedCategories(!expandedCategories)}
          >
            Subcategory
            <span style={{ transform: expandedCategories ? 'rotate(180deg)' : 'rotate(0)' }}>
              ▼
            </span>
          </button>

          {expandedCategories && (
            <div style={{ marginTop: '8px' }}>
              {subCategories
                .filter(sc => sc.subCategoryName.toLowerCase().includes(selectedCategory.toLowerCase()))
                .map((sc) => (
                  <div
                    key={sc.id}
                    style={{
                      fontSize: '14px',
                      cursor: 'pointer',
                      marginBottom: '8px',
                    }}
                    onClick={() => setSelectedSubCategory(sc.subCategoryName)}
                  >
                    {sc.subCategoryName}
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {/* Brands */}
      <div style={{ marginBottom: '24px' }}>
        <button
          style={{
            width: '100%',
            textAlign: 'left',
            background: 'none',
            border: 'none',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          onClick={() => setExpandedBrands(!expandedBrands)}
        >
          Brands
          <span style={{ transform: expandedBrands ? 'rotate(180deg)' : 'rotate(0)' }}>
            ▼
          </span>
        </button>

        {expandedBrands && (
          <div style={{ marginTop: '8px' }}>
            {brands.map((brand) => (
              <label key={brand.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand.id)}
                  onChange={() => handleBrandChange(brand.id)}
                  style={{ marginRight: '8px' }}
                />
                {brand.brandName}
              </label>
            ))}
            <div
              style={{
                color: '#e74c3c',
                fontSize: '14px',
                cursor: 'pointer',
                marginTop: '8px',
              }}
              onClick={() => setExpandedBrands(false)}
            >
              See all
            </div>
          </div>
        )}
      </div>

      {/* Features */}
      <div style={{ marginBottom: '24px' }}>
        <button
          style={{
            width: '100%',
            textAlign: 'left',
            background: 'none',
            border: 'none',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          onClick={() => setExpandedFeatures(!expandedFeatures)}
        >
          Features
          <span style={{ transform: expandedFeatures ? 'rotate(180deg)' : 'rotate(0)' }}>
            ▼
          </span>
        </button>

        {expandedFeatures && (
          <div style={{ marginTop: '8px' }}>
            {['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory'].map((feature) => (
              <label key={feature} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <input
                  type="checkbox"
                  checked={selectedFeatures.includes(feature)}
                  onChange={() => handleFeatureChange(feature)}
                  style={{ marginRight: '8px' }}
                />
                {feature}
              </label>
            ))}
            <div
              style={{
                color: '#e74c3c',
                fontSize: '14px',
                cursor: 'pointer',
                marginTop: '8px',
              }}
              onClick={() => setExpandedFeatures(false)}
            >
              See all
            </div>
          </div>
        )}
      </div>

      {/* Price Range */}
      <div style={{ marginBottom: '24px' }}>
        <button
          style={{
            width: '100%',
            textAlign: 'left',
            background: 'none',
            border: 'none',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          onClick={() => setExpandedPrice(!expandedPrice)}
        >
          Price range
          <span style={{ transform: expandedPrice ? 'rotate(180deg)' : 'rotate(0)' }}>
            ▼
          </span>
        </button>

        {expandedPrice && (
          <div style={{ marginTop: '8px' }}>
            <input
              type="range"
              min="0"
              max="99999"
              value={priceRange.max}
              onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
              style={{ width: '100%', height: '6px', marginBottom: '8px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ fontSize: '12px' }}>
                Min <br /> <strong>{priceRange.min}</strong>
              </div>
              <div style={{ fontSize: '12px' }}>
                Max <br /> <strong>{priceRange.max}</strong>
              </div>
            </div>
            <button
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #e74c3c',
                backgroundColor: 'white',
                color: '#e74c3c',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
              }}
              onClick={handleApply}
            >
              Apply
            </button>
          </div>
        )}
      </div>

      {/* Condition */}
      <div style={{ marginBottom: '24px' }}>
        <button
          style={{
            width: '100%',
            textAlign: 'left',
            background: 'none',
            border: 'none',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          onClick={() => setExpandedCondition(!expandedCondition)}
        >
          Condition
          <span style={{ transform: expandedCondition ? 'rotate(180deg)' : 'rotate(0)' }}>
            ▼
          </span>
        </button>

        {expandedCondition && (
          <div style={{ marginTop: '8px' }}>
            {['Any', 'Refurbished', 'Brand new', 'Old items'].map((cond) => (
              <label key={cond} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <input
                  type="radio"
                  name="condition"
                  checked={condition === cond}
                  onChange={() => setCondition(cond)}
                  style={{ marginRight: '8px' }}
                />
                {cond}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Ratings */}
      <div>
        <button
          style={{
            width: '100%',
            textAlign: 'left',
            background: 'none',
            border: 'none',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          onClick={() => setExpandedRatings(!expandedRatings)}
        >
          Ratings
          <span style={{ transform: expandedRatings ? 'rotate(180deg)' : 'rotate(0)' }}>
            ▼
          </span>
        </button>

        {expandedRatings && (
          <div style={{ marginTop: '8px' }}>
            {[5, 4, 3, 2].map((stars) => (
              <label key={stars} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <input
                  type="checkbox"
                  checked={selectedRatings.includes(stars)}
                  onChange={() => handleRatingChange(stars)}
                  style={{ marginRight: '8px' }}
                />
                <div style={{ display: 'flex' }}>
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      style={{
                        color: i < stars ? '#f39c12' : '#ccc',
                        fontSize: '16px',
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterSidebar;