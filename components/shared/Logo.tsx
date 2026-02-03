import Image from "next/image";
const Logo = () => {
    return (
        <Image
        src='/images/logo/headerLogo3.jpg'
        alt='logo'
        width={80}
        height={33}
        className="header-img"
     
         priority
        />
    )
}
export default Logo