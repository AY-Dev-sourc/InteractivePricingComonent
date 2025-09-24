


export default function Toggle({value,onChange}) {
    
    return (
        <>
            <label htmlFor="Billing">Monthly Billing</label>
            <div class="toggle">
                <input 
                    type="checkbox" 
                    id="billing" 
                    checked={value} 
                    onChange={onChange} />
                <label for="billing"></label>
            </div>

            <label htmlFor="Billing">Yearly Billing</label>
            <p>25%</p>
        </>
    )
}