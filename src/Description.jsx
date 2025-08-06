import { useState } from "react"

function Description(props) {
    const [ShowDes, setShowDes] = useState(true)
    const [ShowSpeci, setShowSpeci] = useState(false)
    const [ShowRev, setShowRev] = useState(false)

    const Des = () => {
        setShowDes(true)
        setShowSpeci(false)
        setShowRev(false)
    }

     const Spe = () => {
        setShowSpeci(true)
        setShowDes(false)
        setShowRev(false)
    }

     const Rev = () => {
        setShowRev(true)
        setShowDes(false)
        setShowSpeci(false)
    }


    return <div>
       <div className="flex justify-ceter sm:gap-30 gap-10 sm:ml-60 mt-20">
        <h1 onClick={Des} className="sm:text-3xl font-semibold pb-10 ">Description</h1>
        <h1 onClick={Spe} className="sm:text-3xl font-semibold pb-10">Specification</h1>
        <h1 onClick={Rev} className="sm:text-3xl font-semibold pb-10">Review</h1>
       </div>


       <div className="sm:ml-40 pb-20 ">

        <div style={{display: ShowDes === true? "block" : "none"}} className="pb-10 ">

        <p className="sm:w-220 w-90 pb-10">Experience breathtaking clarity and cinematic immersion like never before with the LG C2 42" 4K Smart OLED EVO TV. Crafted to perfection, this television blends cutting-edge display technology with elegant design, delivering a premium viewing experience for your home. The OLED EVO panel offers richer colors, deeper blacks, and stunning contrast ratios, making every frame feel alive and vivid. Whether you're watching your favorite movie, streaming a high-action sports game, or gaming with friends, the LG C2 elevates your entertainment to new heights.
            Equipped with LG’s latest α9 Gen5 AI Processor, this TV intelligently enhances picture and sound quality in real-time, providing a smooth and personalized experience. The 4K Ultra HD resolution ensures every detail is captured, while the 120Hz refresh rate keeps fast-moving scenes crystal clear and blur-free. With support for Dolby Vision IQ and Dolby Atmos, you’ll feel the surround sound and visual depth in every moment.
        </p>

        <p className="sm:w-300 w-100">* The built-in webOS platform makes streaming seamless with quick access to Netflix, Prime Video, Disney+, and more.</p>
        <p className="sm:w-300 w-90">** Designed with gamers in mind, the LG C2 includes NVIDIA G-Sync and AMD FreeSync technologies, ensuring lag-free, responsive gameplay.</p>
        <p className="sm:w-300 w-90">*** Slim, sleek, and sophisticated, it enhances the aesthetics of any room while delivering top-tier performance. The LG C2 is more than just a television.</p>
        <p className="sm:w-300 w-90">**** With energy-efficient operation and a user-friendly interface, it's ideal for tech lovers, movie buffs, and modern homes alike.</p>
        <p className="sm:w-300 w-90">***** Whether you're upgrading your current setup or building your dream living room, the LG C2 42" OLED TV is a choice you’ll never regret.</p>
        </div>



        <div style={{display: ShowSpeci === true? "block" : ""}} className="hidden pb-10">
        <p className="sm:w-220 w-90 pb-10">The LG C2 42-inch 4K Smart OLED EVO TV is packed with high-end specifications designed to satisfy both casual viewers and tech-savvy users. It features a 42-inch OLED EVO panel with self-lit pixels, delivering perfect blacks, infinite contrast, and vibrant colors for a stunning visual experience. The display supports native 4K resolution (3840 x 2160), along with HDR formats including Dolby Vision IQ, HDR10, and HLG, ensuring every scene is vivid and true to life. Powered by LG's α9 Gen5 AI Processor 4K, the TV automatically optimizes picture and sound settings based on the type of content being displayed.
           For gamers, the TV offers a 120Hz refresh rate, NVIDIA G-Sync, AMD FreeSync Premium, and VRR (Variable Refresh Rate) support, reducing lag and stutter for smooth gameplay. It also includes four HDMI 2.1 ports, making it future-proof and compatible with the latest gaming consoles like PlayStation 5 and Xbox Series X. Audio quality is just as impressive, with a 2.2 channel 40W speaker system and support for Dolby Atmos, delivering immersive surround sound directly from the TV speakers.
        </p>

        <p className="sm:w-300 w-90">* The LG C2 runs on the latest webOS platform, giving users access to streaming services such as Netflix, Disney+, YouTube, Apple TV,</p>
        <p className="sm:w-300 w-90">** Amazon Prime Video right out of the box. It supports voice control through LG ThinQ AI, Google Assistant, and Amazon Alexa.</p>
        <p className="sm:w-300 w-90">*** Connectivity options include Bluetooth 5.0, Wi-Fi 802.11ac, Ethernet, USB, and optical audio out. With its ultra-slim bezel and lightweight design,</p>
        <p className="sm:w-300 w-90">**** the TV can be wall-mounted or placed on a stand, complementing any modern living space.</p>
        <p className="sm:w-300 w-90">***** he package includes a Magic Remote for intuitive control, and the device supports Apple AirPlay 2 and HomeKit for seamless integration with Apple devices.</p>
        </div>



        <div style={{display: ShowRev === true? "block" : ""}} className="hidden">
        <p className="sm:w-220 w-90 pb-10">Setup was quick, and the webOS interface is intuitive and fast. Streaming apps run smoothly, and I love having everything in one place without needing external devices. The sound is better than I expected for built-in speakers, especially with Dolby Atmos turned on—it fills the room nicely. Gaming is incredible too; the low input lag and 120Hz refresh rate make it perfect for my PS5. It’s fast, fluid, and visually sharp.
           One thing to note is that the screen can reflect a bit in very bright rooms, but it’s not a dealbreaker. Overall, this TV strikes a great balance between premium performance and smart features. I genuinely feel like I got my money’s worth. If you're looking for a powerful, future-proof smart TV in a smaller size, the LG C2 is 100% worth it.
       </p>

        <p className="sm:w-300 w-100">* I’ve had the LG C2 42" OLED EVO TV for about a month now, and I have to say—it has completely transformed the way I watch content.</p>
        <p className="sm:w-300 w-90">** The picture quality is absolutely stunning, with rich colors, deep blacks, and crisp detail that makes everything from movies to live sports feel immersive.</p>
        <p className="sm:w-300 w-90">*** The OLED EVO panel really makes a difference, especially in dark scenes.</p>
        <p className="sm:w-300 w-90">**** I was also impressed by how thin and lightweight the TV is, which made wall-mounting super easy.</p>
        </div>
        
        </div>

                 <h1 className="text-center text-3xl font-bold ">Related Products</h1>

    </div>
}

export default Description