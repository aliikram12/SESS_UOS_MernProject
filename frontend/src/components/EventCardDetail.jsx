export default function EventCardDetail({ image, title, date, description }) {
    return (
        <>
            <div className="bg-gradient-to-r from-blue-800 to-blue-900 rounded-2xl p-6 mb-6 flex flex-col md:flex-row items-center gap-6 text-white transition-all duration-300 hover:shadow-xl">
                <div className="w-full md:w-80 flex-shrink-0">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-48 md:h-40 object-cover rounded-lg"
                    />
                </div>
                <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">{title}</h3>
                    <p className="text-blue-200 mb-4 text-lg">{date}</p>
                    <p className="text-blue-100 leading-relaxed">{description}</p>
                </div>
            </div>
        </>
    );
}