import React from 'react'
import Cardhover from '../ui/cardhover'

export default function Section() {
    return (
        <section className  ="max-w-7xl m-auto mt-11">
            <div className='flex justify-center gap-8'>
            <Cardhover/>
            <Cardhover/>
            <Cardhover/>
            <Cardhover/>
            </div>
        </section>
    )
}
