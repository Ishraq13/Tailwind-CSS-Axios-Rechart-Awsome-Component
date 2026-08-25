import React from 'react';
import Feature from '../Feature/Feature';

const PricingCard = ({pricing}) => {

    const {name, price, description, features} = pricing
    return (
        <div className='bg-amber-800 border rounded-2xl flex flex-col'>
            {/* Card Header */}
            <div>
                <h3 className='text-5xl'>{name}</h3>
                <h4 className='text-4xl'>{price}</h4>
            </div>
            {/* card body */}
            <div className='bg-amber-600 p-4 m-4 rounded flex-1'>
                <p>{description}</p>
                {
                    features.map((feature,index) => <Feature  key={index} feature={feature}></Feature>)
                }
            </div>
            <button className="btn w-full">Subscribe</button>
        </div>
    );
};

export default PricingCard;