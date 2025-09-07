import ColorPicker from '@rc-component/color-picker';
import '@rc-component/color-picker/assets/index.css';
import { useFontColorStore } from '@/utils/stores'


const TasteTheRainbow = () =>{
    const { setColor } = useFontColorStore()
    return(
    <ColorPicker 
        defaultValue={"#f00"}
        onChange={ (value) => {
            setColor(value.toHexString())
        }}
    />);
}
export default TasteTheRainbow;