import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const Feature = ({feature}) => {

    return (
        <div> 
            <p className='flex gap-3 mt-4'> <CircleCheckBig></CircleCheckBig> {feature}</p>
        </div>
    );
};

export default Feature;