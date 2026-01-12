import { useForm } from "react-hook-form";
import { useFlights } from "../hooks/useFlights";

export const Flights = () => {
  const { register, handleSubmit, reset } = useForm();
  const { query, createMutation, deleteMutation } = useFlights();

  const onSubmit = (data: any) => {
    createMutation.mutate(data, { onSuccess: () => reset() });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-8 uppercase italic">
        Airport Management
      </h2>

      {/* Reys yaratish formasi */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 mb-10">
        <h3 className="text-blue-700 font-bold mb-4 flex items-center gap-2">
          ✈️ Yangi reys yaratish
        </h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">
              Reys raqami
            </label>
            <input
              {...register("flightNum")}
              className="w-full border p-2 rounded-lg outline-none focus:ring-2 ring-blue-500"
              placeholder="HY-301"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">
              Aviakompaniya
            </label>
            <input
              {...register("flightCompany")}
              className="w-full border p-2 rounded-lg outline-none focus:ring-2 ring-blue-500"
              placeholder="Uzbekistan Airways"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="datetime-local"
              {...register("departureTime")}
              className="border p-2 rounded-lg w-full text-sm"
            />
            <input
              type="datetime-local"
              {...register("arrivalTime")}
              className="border p-2 rounded-lg w-full text-sm"
            />
          </div>
          <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition">
            Reysni yaratish
          </button>
        </form>
      </div>

      {/* Ma'lumotlar ro'yxati (Grid ko'rinishi) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {query.data?.map((f: any) => (
          <div
            key={f.id}
            className="p-4 border border-blue-200 rounded-xl bg-white flex justify-between items-center shadow-sm border-l-[6px] border-l-blue-500"
          >
            <div>
              <h4 className="font-bold text-lg text-gray-800">{f.flightNum}</h4>
              <p className="text-sm text-blue-600 font-medium">
                {f.flightCompany}
              </p>
              <div className="text-[10px] text-gray-400 mt-2 italic">
                <p>🛫 {f.departureTime?.replace("T", " ").slice(0, 16)}</p>
                <p>🛬 {f.arrivalTime?.replace("T", " ").slice(0, 16)}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button className="bg-yellow-400 p-2 rounded-md text-white shadow">
                ✏️
              </button>
              <button
                onClick={() => deleteMutation.mutate(f.id)}
                className="bg-red-500 p-2 rounded-md text-white shadow"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
