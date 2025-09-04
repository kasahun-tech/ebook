import { Link, useLocation } from "react-router-dom";

const OrderSuccessPage = () => {
  const { state } = useLocation();
  const purchasedItems = state?.purchasedItems || [];

  return (
    <div className="max-w-2xl mx-auto p-6 mt-20 text-center">
      <h1 className="text-3xl font-bold mb-4">Thank You for Your Purchase!</h1>
      <p className="mb-6">Your digital files are ready to download below.</p>

      {purchasedItems.length > 0 ? (
        <div className="space-y-6">
          {purchasedItems.map((item) => (
            <div key={item.id} className="border rounded p-4 bg-gray-50">
              <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
              <div className="flex justify-center flex-wrap gap-4">
                {item.pdfUrl && (
                  <a
                    href={item.pdfUrl}
                    download
                    className="bg-black text-white py-2 px-4 rounded hover:opacity-80"
                  >
                    Download PDF
                  </a>
                )}
                {item.audioUrl && (
                  <a
                    href={item.audioUrl}
                    download
                    className="bg-black text-white py-2 px-4 rounded hover:opacity-80"
                  >
                    Download Audio
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No purchased items found.</p>
      )}

      <Link
        to="/shop"
        className="block mt-10 text-blue-600 underline hover:text-blue-800"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccessPage;
