import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';
import DaisyCard from '../DaisyCard/DaisyCard';

const PricingOptions = ({pricingPromise}) => {
    
    const pricingData = use(pricingPromise)


    return (
        <div>
             <h2 className='text-5xl'>Buy Memebership Card</h2>
             <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-3'>
                {/* {
                    pricingData.map(pricing=><PricingCard key={pricing.id} pricing={pricing} ></PricingCard>)
                } */}
                {
                    pricingData.map(pricing=><DaisyCard key={pricing.id} pricing={pricing}></DaisyCard>)
                }
             </div>
        </div>
    );
};

export default PricingOptions;