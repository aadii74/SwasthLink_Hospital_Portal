"use client";

import { Pill, Plus, Trash2 } from "lucide-react";

const frequencies = [
  "Once a day",
  "Twice a day",
  "Thrice a day",
  "Four times a day",
  "Every 6 hours",
  "As needed",
];

export default function PrescriptionMedicines({
  medicines,
  updateMedicine,
  addMedicine,
  removeMedicine,
}) {
  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-green-50 p-2 text-green-600">
            <Pill size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Medicines
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Add every medicine included in this prescription.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={addMedicine}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
        >
          <Plus size={17} />
          Add Medicine
        </button>
      </div>

      <div className="space-y-4">
        {medicines.map((medicine, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-100 bg-slate-50 p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-700">
                Medicine {index + 1}
              </p>

              {medicines.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeMedicine(index)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 size={15} />
                  Remove
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor={`medicine-name-${index}`}
                  className="mb-2 block text-xs font-medium text-slate-600"
                >
                  Medicine Name
                </label>

                <input
                  id={`medicine-name-${index}`}
                  type="text"
                  value={medicine.name}
                  onChange={(event) =>
                    updateMedicine(index, "name", event.target.value)
                  }
                  placeholder="e.g. Paracetamol 650 mg"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor={`medicine-dosage-${index}`}
                  className="mb-2 block text-xs font-medium text-slate-600"
                >
                  Dosage
                </label>

                <input
                  id={`medicine-dosage-${index}`}
                  type="text"
                  value={medicine.dosage}
                  onChange={(event) =>
                    updateMedicine(index, "dosage", event.target.value)
                  }
                  placeholder="e.g. 1 tablet"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor={`medicine-frequency-${index}`}
                  className="mb-2 block text-xs font-medium text-slate-600"
                >
                  Frequency
                </label>

                <select
                  id={`medicine-frequency-${index}`}
                  value={medicine.frequency}
                  onChange={(event) =>
                    updateMedicine(index, "frequency", event.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Select frequency</option>

                  {frequencies.map((frequency) => (
                    <option key={frequency} value={frequency}>
                      {frequency}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`medicine-duration-${index}`}
                  className="mb-2 block text-xs font-medium text-slate-600"
                >
                  Duration
                </label>

                <input
                  id={`medicine-duration-${index}`}
                  type="text"
                  value={medicine.duration}
                  onChange={(event) =>
                    updateMedicine(index, "duration", event.target.value)
                  }
                  placeholder="e.g. 5 days"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor={`medicine-instructions-${index}`}
                  className="mb-2 block text-xs font-medium text-slate-600"
                >
                  Instructions
                </label>

                <input
                  id={`medicine-instructions-${index}`}
                  type="text"
                  value={medicine.instructions}
                  onChange={(event) =>
                    updateMedicine(index, "instructions", event.target.value)
                  }
                  placeholder="e.g. After meals"
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
