import "./global.css";
import Navbar from "@/components/Navbar"


export const metadata = {
    title: 'My Portfolio',
    description : 'Generated bty next.js',
}

export default function RootLayout({
    children,
}:{
    children: React.ReactNode
}){
    return(
        <html lang="en">
            <body className="bg-[#131313] text-white font-[Gilroy]">
                <Navbar />
                {children}
            </body>
        </html>
    )
}