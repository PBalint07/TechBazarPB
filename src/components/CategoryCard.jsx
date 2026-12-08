import React from 'react'
import * as FaIcons from 'react-icons/fa6'
import { FaQuestion } from 'react-icons/fa'

export const CategoryCard = ({ name, title, description, desc, icon }) => {
    const categoryName = name || title || ''
    const icons = {
        'laptopok': 'FaLaptop',
        'processzorok': 'FaMicrochip',
        'háttértárak': 'FaHardDrive',
        'perifériák': 'FaKeyboard',
        'monitorok': 'FaDesktop',
        'konzolok': 'FaGamepad',
        'videókártyák': 'FaDisplay',
        'memóriák (ram)': 'FaMemory'
    }
    const ReactIcon = FaIcons[icon || icons[categoryName.toLowerCase()]] || FaQuestion

    return (
        <div className='tb-category-card gap-4'>
            <ReactIcon size={28} className='tb-category-icon' />
            <h2 className='tb-category-title'>{categoryName}</h2>
            <p className='tb-category-description'>{description || desc || ''}</p>
        </div>
    )
}
