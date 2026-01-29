export default function EventCard({ image, title, date, showButton }) {
    return (
        <>
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-lg p-6 text-white h-full transition-transform duration-300 hover:scale-105">
                <div className="mb-4">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-48 object-cover rounded-lg"
                    />
                </div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>

                <div className="flex items-center justify-between mt-4">
                    <p className="text-blue-200">{date}</p>

                    {showButton && (
                        <span
                            className="text-white font-bold border-b-2 border-white cursor-pointer
                            transition-all duration-300 transform hover:scale-110
                            flex items-center gap-2 group"
                        >
                            See More
                            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </span>
                    )}
                </div>
            </div>
        </>
    );
}