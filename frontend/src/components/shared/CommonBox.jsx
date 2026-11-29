import { FaArrowRightLong } from "react-icons/fa6";
export default function CommonBox({ Heading, Link, linkTo, customComponent, width, height }) {
    const size = { width: "97%", height: "98%" };
    return (
        <div
            className='shadow-[0_0_20px_rgba(0,0,0,0.06)] rounded-[10px] grid grid-rows-[20%_80%]'
            style={{
                width: width !== undefined ? width : size.width,
                height: height !== undefined ? height : size.height
            }}
        >
            <div className='w-full h-full p-2 flex items-center justify-between'>
                <h1 className='font-bold text-base text-[20px]'>{Heading}</h1>
                <div className='color-blue-500'>
                    <a href={linkTo}>{Link} <FaArrowRightLong /></a>
                    
                </div>
            </div>
            <div>
                {customComponent}
            </div>
        </div>
    )
}
