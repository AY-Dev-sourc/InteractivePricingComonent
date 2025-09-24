import { useState } from "react"
import Toggle from "./Toggle"
import Slider from "./Slider"

const pricingData = [
    { views: "10K", price: 8 },
    { views: "50K", price: 12 },
    { views: "100K", price: 16 },
    { views: "500K", price: 24 },
    { views: "1M", price: 36 },
]

export default function Card() {
    const [index, setindex] = useState(2)
    const [isMonthly, setIsMonthly] = useState(false)

    const currentPlan = pricingData[index];


    function HandleToggle() {
        setIsMonthly(prev => !prev)
    }

    const NewPrice = isMonthly ? (currentPlan.price * 0.75).toFixed(2) : currentPlan.price.toFixed(2)

    return (
        <>
            <section className="card">
                <div className="grid">
                    <p className="pages">{currentPlan.views} Pageviews</p>
                    <div className="price">
                        <p>${NewPrice}</p> 
                        <p>{isMonthly? " /year":" /mouth"}</p>
                    </div>
                    <Slider value={index} onChange={setindex}/>
                </div>
                <div className="billing-toggle">
                    <Toggle value={isMonthly} onChange={HandleToggle}/>
                </div>
                <div className="line"></div>
                <div className="description">
                    <nav>
                        <ul>
                        <li>Unlimited websites</li>
                        <li>100% data ownership</li>
                        <li>Email reports</li>
                        </ul>
                    </nav>
                    <button type="button">Start my trial</button>
                </div>
            </section>
        </>
    )
}