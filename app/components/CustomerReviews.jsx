const reviews = [
    {
        name:"Shelly Russel",
        rating: 5,
        review:"just got my hands on some absolutely awesome plants, and couldn't be happier"

    },
    {
        name:"Wolfson",
        rating: 5,
        review:"The plants exude charm  and vitality. They're so lush and fresh looking"


    },
    {
        name:"Coral Huels",
        rating:5,
        review:"It's like bringing a little piece of nature indoors.Definitely worth the investment-my plant collection has never looked better"

    }
]

export default function CustomerReviews(){
    return(
        <section className="px-6 py-12 bh-[#1a1f1a]">
            <div className="text-white text-2x1 font-semibold border border-white px-6 py-2 rounded-full">
                <h2 className="text-white text-2x1 font-semibold border border-white px-6 py-2 rounded-full">
                    Customer Review
                </h2>
            </div>

            <div className="grid grid-cols-3 gap-6">
                {reviews.map((review,index) => (
                    <div key={index} className="bg-[#2a2f2a] rounded-2x1 p-6 flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                {review.name[0]}
                            </div>   

                        </div>
                        <p className="text-white font-semibold">{review.name}</p>
                        <p className="text-yellow-400 text-sm">{"★".repeat(review.rating)}</p>
                        <div>

                        </div>
                        <p className="text-gray-400 text-sm">{review.review}</p>
                        </div>
                ))}
            </div>
        </section>
    )
}