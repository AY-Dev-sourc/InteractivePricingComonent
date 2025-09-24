export default function Slider({ value, onChange }) {
    // حساب نسبة الامتلاء بالنسبة لأقصى قيمة
    const percentage = (value / 4) * 100 

    const sliderStyle = {
        background: `linear-gradient(to right, hsl(174, 77%, 80%) ${percentage}%, hsl(224, 65%, 95%) ${percentage}%)`
    }

    return (
        <div className="slider">
        <input
            type="range"
            id="Slider"
            min="0"
            max="4"
            step="1"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            style={sliderStyle}
        />
        </div>
    )
}
