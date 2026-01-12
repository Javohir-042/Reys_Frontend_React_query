import { useState } from "react";
import { useForm } from "react-hook-form";
import { useUsers } from "../hooks/useUsers";
import { useFlights } from "../hooks/useFlights";

export const Users = () => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const { register, handleSubmit, reset, setValue } = useForm();

  const { usersQuery, createMutation, deleteMutation, updateMutation } =
    useUsers();
  const { query: flightsQuery } = useFlights();

  const handleEdit = (user: any) => {
    setEditingId(user.id); 
    setValue("userName", user.userName);
    setValue("age", user.age);
    setValue("country", user.country);
    setValue("flightId", user.flightId); 

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = (data: any) => {
    const payload = {
      userName: data.userName,
      age: Number(data.age),
      country: data.country,
      flightId: Number(data.flightId),
    };

    if (editingId) {
      updateMutation.mutate(
        { id: editingId, data: payload },
        {
          onSuccess: () => {
            reset();
            setEditingId(null);
            alert("Ma'lumot muvaffaqiyatli yangilandi!");
          },
        }
      );
    } else {
      createMutation.mutate(payload, {
        onSuccess: () => {
          reset();
          alert("Muvaffaqiyatli yaratildi!");
        },
      });
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    reset();
  };



  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-center text-green-700 mb-8 uppercase tracking-widest italic">
        Yo'lovchilar Ro'yxati
      </h2>

      {/* Forma qismi */}
      <div
        className={`p-6 rounded-2xl shadow-lg border transition-all duration-300 ${
          editingId
            ? "bg-yellow-50 border-yellow-200"
            : "bg-white border-gray-100"
        } mb-10`}
      >
        <h3
          className={`${
            editingId ? "text-yellow-700" : "text-green-700"
          } font-bold mb-4 flex items-center gap-2 border-b pb-2`}
        >
          {editingId
            ? "✏️ Ma'lumotni tahrirlash"
            : "🎫 Yangi yo'lovchi qo'shish"}
        </h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-500 block mb-1 uppercase">
              Ism sharifi
            </label>
            <input
              {...register("userName", { required: true })}
              className="w-full border p-2.5 rounded-lg outline-none focus:ring-2 ring-green-500"
              placeholder="Ism sharifni kiriting"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1 uppercase">
                Yoshi
              </label>
              <input
                type="number"
                {...register("age")}
                className="w-full border p-2.5 rounded-lg outline-none"
                placeholder="Masalan: 25"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1 uppercase">
                Davlat
              </label>
              <input
                {...register("country")}
                className="w-full border p-2.5 rounded-lg outline-none"
                placeholder="O'zbekiston"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-500 block mb-1 uppercase">
              Reysni tanlang
            </label>
            <select
              {...register("flightId")}
              className="w-full border p-2.5 rounded-lg outline-none bg-gray-50 cursor-pointer"
            >
              <option value="">-- Reysni tanlang --</option>
              {flightsQuery.data?.map((f: any) => (
                <option key={f.id} value={f.id}>
                  {f.flightNum} - {f.flightCompany}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={createMutation.isPending || updateMutation.isPending}
              className={`flex-1 ${
                editingId
                  ? "bg-yellow-600 hover:bg-yellow-700"
                  : "bg-green-600 hover:bg-green-700"
              } text-white font-bold py-3 rounded-xl transition shadow-md active:scale-95 disabled:bg-gray-400`}
            >
              {createMutation.isPending || updateMutation.isPending
                ? "Saqlanmoqda..."
                : editingId
                ? "O'zgarishni saqlash"
                : "Biletni tasdiqlash"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="px-6 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition"
              >
                Bekor qilish
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Ro'yxat qismi */}
      <div className="space-y-4">
        {usersQuery.data?.map((user: any) => (
          <div
            key={user.id}
            className="p-4 border rounded-xl bg-white flex justify-between items-center shadow-sm border-l-[6px] border-l-green-500 hover:shadow-md transition"
          >
            <div>
              <h4 className="font-bold text-lg text-gray-900">
                {user.userName}
              </h4>
              <p className="text-sm text-gray-500 uppercase font-medium">
                {user.country} | {user.age} yosh
              </p>
              <p className="text-[11px] text-green-600 font-bold mt-1">
                🛫 Reys: {user.flight?.flightNum || "Tayinlanmagan"}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => handleEdit(user)}
                className="px-4 py-1.5 text-[10px] font-black border border-blue-400 text-blue-500 rounded-md hover:bg-blue-600 hover:text-white transition tracking-tighter"
              >
                EDIT
              </button>
              <button
                onClick={() => {
                  if (window.confirm("O'chirilsinmi?"))
                    deleteMutation.mutate(user.id);
                }}
                className="px-4 py-1.5 text-[10px] font-black border border-red-400 text-red-500 rounded-md hover:bg-red-600 hover:text-white transition tracking-tighter"
              >
                DELETE
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
