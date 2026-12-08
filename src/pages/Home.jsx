import React from 'react'
import { getCategories } from '../api'
import { useState } from 'react'
import { useEffect } from 'react'
import { CategoryCard } from '../components/CategoryCard'

export const Home = () => {
    const [categories, setCategories] = useState([])
    const [error, setError] = useState(false)

    useEffect(() => {
        getCategories()
            .then(data => setCategories(Array.isArray(data) ? data : []))
            .catch(() => setError(true))
    }, [])

    return (
        <div className='tb-home'>
            {error && <p>Nem sikerült betölteni a kategóriákat.</p>}
            <div className='tb-categories-grid'>
                {categories.map((obj, index) =>
                    <CategoryCard key={obj.id || index} {...obj} />
                )}
            </div>
        </div>
    )
}
