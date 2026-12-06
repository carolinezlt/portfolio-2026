import Link from 'next/link'

export function Navbar() {
    return (
        <nav className="grid grid-cols-12 items-start gap-x-6 px-6 py-5">
            <div className="col-span-2">
                <Link href="/">
                    Caroline<br />Zhang
                </Link>
            </div>

            <div className="col-span-3">
                <p className="mb-3">CS | ARCHITECTURE | XR</p>

                <div className="grid grid-cols-2 gap-x-4">
                    <div>
                        <p>About</p>
                        <p>CV</p>
                    </div>

                    <div>
                        <p>Critical Matter</p>
                        <p>Future Sketches</p>
                        <p>Tangible Media</p>
                    </div>
                </div>
            </div>
            <div className="col-span-3">
            </div>

            <div className="col-span-3 flex items-start gap-4">
                <div>
                <p>Dental Anatomy XR</p>
                <p>Borrowed Remembrances</p>
                <p>VHard - Bouldering XR</p>
                <p>Foveated Geometry</p>
                <p>Library of Living Traces</p>
                <p>Proximity to Possibility</p>
                <p>Porous Afterlifes</p>
                </div>
                <p className="rotate-180 [writing-mode:vertical-rl]">Projects</p>
            </div>

            <div className="col-span-1">
                <p>ALL</p>
                <p>PDF</p>
            </div>
        </nav>
    )
}
