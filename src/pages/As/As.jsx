import React from 'react'

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-2 md:p-4 lg:p-6">
      <div className="overflow-x-auto mb-6">
  <table className="min-w-full border border-gray-300 divide-y divide-gray-200">
    <tbody className="bg-white text-sm text-gray-800">
      <tr>
        <td className="px-4 py-3 font-semibold text-gray-600 border-r border-gray-200 w-1/4">
          Project Name:
        </td>
        <td className="px-4 py-3 w-1/4">The estate residences</td>
        <td className="px-4 py-3 font-semibold text-gray-600 border-r border-gray-200 w-1/4">
          Report Date:
        </td>
        <td className="px-4 py-3 text-blue-600 w-1/4">26-Jul-25</td>
      </tr>
      <tr className="bg-gray-50">
        <td className="px-4 py-3 font-semibold text-gray-600 border-r border-gray-200">
          Location:
        </td>
        <td className="px-4 py-3">Sector-63A, Gurugram</td>
        <td className="px-4 py-3 font-semibold text-gray-600 border-r border-gray-200">
          Report Prepared By:
        </td>
        <td className="px-4 py-3">Ajay</td>
      </tr>
    </tbody>
  </table>
</div>


      {/* Main Dashboard Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        
        {/* SOCM Dashboard */}
        <div className="bg-slate-800 rounded-xl p-4 text-white shadow-lg min-h-fit">
          <h3 className="text-center text-base font-bold mb-4 text-blue-300">SOCM Dashboard</h3>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-green-600 p-3 rounded-lg text-center shadow-md">
              <div className="text-xs mb-1 leading-tight">Cumulative recorded till previous day</div>
              <div className="text-2xl font-bold">11</div>
            </div>
            <div className="bg-gray-600 p-3 rounded-lg text-center shadow-md">
              <div className="text-xs mb-1 leading-tight">Closed till previous day</div>
              <div className="text-2xl font-bold">3</div>
            </div>
            <div className="bg-yellow-600 p-3 rounded-lg text-center shadow-md">
              <div className="text-xs mb-1 leading-tight">Based on report data</div>
              <div className="text-2xl font-bold">0</div>
            </div>
            <div className="bg-red-600 p-3 rounded-lg text-center shadow-md">
              <div className="text-xs mb-1 leading-tight">Open on report date</div>
              <div className="text-2xl font-bold">8</div>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-center font-semibold mb-3 text-blue-300 text-sm">SOCM AGEING ANALYSIS</h4>
            <div className="grid grid-cols-3 gap-1 mb-3">
              <div className="bg-green-600 p-2 text-center rounded">
                <div className="text-xs mb-1">Less than 7 days</div>
                <div className="font-bold">0</div>
              </div>
              <div className="bg-yellow-600 p-2 text-center rounded">
                <div className="text-xs mb-1">7-30 days</div>
                <div className="font-bold">0</div>
              </div>
              <div className="bg-red-600 p-2 text-center rounded">
                <div className="text-xs mb-1">30+ days</div>
                <div className="font-bold">0</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="bg-gray-600 p-2 text-center rounded">
                <div className="text-xs mb-1">7-30 range</div>
                <div className="font-bold">0</div>
              </div>
              <div className="bg-red-700 p-2 text-center rounded">
                <div className="text-xs mb-1">SOCM to NCRs</div>
                <div className="font-bold">0</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-sm font-bold">16%</span>
            </div>
          </div>
        </div>

        {/* NCRs Dashboard */}
        <div className="bg-slate-800 rounded-xl p-4 text-white shadow-lg min-h-fit">
          <h3 className="text-center text-base font-bold mb-4 text-blue-300">NCRs Dashboard</h3>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-1 shadow-md">
                <span className="text-xs">✓</span>
              </div>
              <div className="text-xs mb-1 leading-tight">Cumulative till previous</div>
              <div className="font-bold text-green-400">9</div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-1 shadow-md">
                <span className="text-xs">✓</span>
              </div>
              <div className="text-xs mb-1 leading-tight">Closed today</div>
              <div className="font-bold text-green-400">2</div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-1 shadow-md">
                <span className="text-xs">!</span>
              </div>
              <div className="text-xs mb-1 leading-tight">In progress</div>
              <div className="font-bold text-yellow-400">0</div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-1 shadow-md">
                <span className="text-xs">✕</span>
              </div>
              <div className="text-xs mb-1 leading-tight">Open NCRs</div>
              <div className="font-bold text-red-400">7</div>
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-center font-semibold mb-3 text-blue-300 text-sm">NCR AGEING ANALYSIS</h4>
            <div className="grid grid-cols-3 gap-1 mb-3">
              <div className="bg-green-600 p-2 text-center rounded">
                <div className="text-xs mb-1">Less than 30</div>
                <div className="font-bold">0</div>
              </div>
              <div className="bg-yellow-600 p-2 text-center rounded">
                <div className="text-xs mb-1">30-60 days</div>
                <div className="font-bold">0</div>
              </div>
              <div className="bg-red-600 p-2 text-center rounded">
                <div className="text-xs mb-1">60+ days</div>
                <div className="font-bold">0</div>
              </div>
            </div>
            <div className="bg-red-600 p-2 text-center rounded">
              <div className="text-xs font-semibold">Open NCRs %</div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-sm font-bold">19%</span>
            </div>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Training & Mockup Activities */}
        <div className="bg-slate-800 rounded-xl p-4 text-white shadow-lg min-h-fit">
          <h3 className="text-center text-base font-bold mb-4 text-blue-300">Training & Mockup Activities</h3>
          
          <div className="space-y-4 mb-4">
            <div>
              <div className="bg-yellow-500 p-2 rounded-lg mb-3 text-center shadow-md">
                <div className="font-semibold text-black text-sm">TRAINING RECORD</div>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    <span>Cumulative Hours</span>
                  </div>
                  <span className="font-bold">120</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    <span>Staff Covered</span>
                  </div>
                  <span className="font-bold">25</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-gray-500 rounded-full mr-2"></span>
                    <span>Hours/Person</span>
                  </div>
                  <span className="font-bold">4.8</span>
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-yellow-500 p-2 rounded-lg mb-3 text-center shadow-md">
                <div className="font-semibold text-black text-sm">MOCK UP</div>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                    <span>Total Mockups</span>
                  </div>
                  <span className="font-bold text-lg">1</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    <span>Today's Mockups</span>
                  </div>
                  <span className="font-bold text-lg">1</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-500 p-3 rounded-lg text-black shadow-md">
            <h4 className="font-semibold text-center mb-2 text-sm">TRAINING TOPICS</h4>
            <div className="text-xs space-y-1">
              <div>• Quality control procedures</div>
              <div>• Safety protocols</div>
              <div>• Material handling</div>
              <div>• Documentation guidelines</div>
            </div>
          </div>
        </div>

        {/* Project Overall Quality Score */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden min-h-fit">
          <div className="bg-gray-800 text-white p-3">
            <h3 className="text-center font-bold text-sm">Project Overall Quality Score</h3>
          </div>
          <div className="p-4">
            <div className="flex justify-center mb-4">
              <div className="relative w-24 h-24">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
                  <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#ef4444" strokeWidth="3" strokeDasharray="25 75" strokeDashoffset="25"></circle>
                  <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#eab308" strokeWidth="3" strokeDasharray="25 75" strokeDashoffset="0"></circle>
                  <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#22c55e" strokeWidth="3" strokeDasharray="50 75" strokeDashoffset="-50"></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-800">61.00%</div>
                    <div className="text-xs text-gray-600">Quality Score</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
                                                                                                                                                                        
          {/* Site Observations */}
          <div className="bg-yellow-400 p-3 mx-3 rounded-lg mb-3 shadow-md">
            <h4 className="font-bold text-center text-gray-800 mb-1 text-sm">SITE OBSERVATIONS</h4>
            <div className="text-center font-semibold text-gray-800 mb-1 text-xs">Good Practice Implemented</div>
            <ul className="text-xs text-gray-800">
              <li>• Proper Waste Disposal</li>
            </ul>
          </div>
          
          {/* Photo */}
          <div className="px-3 pb-3">
            <div className="bg-gray-200 rounded-lg h-20 flex items-center justify-center mb-2">
              <span className="text-gray-500 text-xs">Site Photo</span>
            </div>
            <p className="text-xs text-center text-gray-600">Exposed rebar observed in section 86</p>
          </div>
        </div>
        </div>

     


      {/* Work Inspection Record Section */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-8">
        
        {/* Concrete Casting Record */}
        <div className="xl:col-span-4 bg-slate-800 rounded-xl p-6 text-white shadow-lg">
          <div className="bg-yellow-500 p-3 rounded-lg mb-6 shadow-md">
            <h4 className="font-bold text-center text-black">CONCRETE CASTING RECORD</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-4 mb-6">
            <div className="bg-yellow-400 text-black p-3 rounded-lg text-center text-sm shadow-md">
              CUMULATIVE QUANTITY TILL REPORT DATE
            </div>
            <div className="bg-yellow-400 text-black p-3 rounded-lg text-center text-sm shadow-md">
              CONCRETE STRENGTH RECORD
            </div>
          </div>

          <div className="space-y-4 text-sm mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
                <span>Cumulative Qty</span>
              </div>
              <span className="font-bold">2,450 m³</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-3 h-3 bg-gray-500 rounded-full mr-3"></span>
                <span>Current Month</span>
              </div>
              <span className="font-bold">180 m³</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-3 h-3 bg-gray-500 rounded-full mr-3"></span>
                <span>Report Date</span>
              </div>
              <span className="font-bold">25 m³</span>
            </div>
          </div>

          <div className="bg-yellow-500 p-3 rounded-lg mb-6 shadow-md">
            <h5 className="font-bold text-center text-black">PROJECT AVERAGE DAILY CONCRETING</h5>
          </div>

          <div className="text-center">
            <div className="text-sm mb-2 text-blue-300">CURRENT MONTH AVERAGE</div>
            <div className="text-4xl font-bold text-white mb-1">59</div>
            <div className="text-sm text-gray-400">m³/day</div>
          </div>
        </div>

        {/* Work Inspection Record Chart */}
        <div className="xl:col-span-8">
          <div className="bg-yellow-400 p-4 rounded-t-xl shadow-md">
            <h3 className="font-bold text-center text-gray-800 text-lg">Work Inspection Record (WIR)</h3>
          </div>
          <div className="bg-white p-6 rounded-b-xl shadow-lg">
            <div className="mb-8">
              <h4 className="font-bold mb-4 text-gray-800 text-lg">INSPECTION SUMMARY</h4>
              <div className="text-sm mb-6 text-gray-600">No. of inspections done per discipline</div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center">
                  <div className="bg-blue-500 w-full h-20 mb-3 rounded shadow-md flex items-end justify-center">
                    <div className="bg-blue-600 w-8 h-16 rounded-t"></div>
                  </div>
                  <div className="text-sm font-medium mb-1">Civil</div>
                  <div className="font-bold text-xl">64</div>
                </div>
                <div className="text-center">
                  <div className="bg-green-500 w-full h-20 mb-3 rounded shadow-md flex items-end justify-center">
                    <div className="bg-green-600 w-8 h-12 rounded-t"></div>
                  </div>
                  <div className="text-sm font-medium mb-1">MEP</div>
                  <div className="font-bold text-xl">43</div>
                </div>
                <div className="text-center">
                  <div className="bg-purple-500 w-full h-20 mb-3 rounded shadow-md flex items-end justify-center">
                    <div className="bg-purple-600 w-8 h-18 rounded-t"></div>
                  </div>
                  <div className="text-sm font-medium mb-1">Finishing</div>
                  <div className="font-bold text-xl">86</div>
                </div>
                <div className="text-center">
                  <div className="relative w-20 h-20 rounded-full border-4 border-slate-600 mx-auto mb-3 shadow-lg">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-gray-800">75%</span>
                    </div>
                  </div>
                  <div className="text-sm font-medium">Pass Rate</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-800 text-white p-3 text-center rounded-lg shadow-md">
                <div className="text-sm font-bold">1 DEC 20</div>
                <div className="text-xs">Start Date</div>
              </div>
              <div className="bg-gray-800 text-white p-3 text-center rounded-lg shadow-md">
                <div className="text-sm font-bold">26 DEC 20</div>
                <div className="text-xs">End Date</div>
              </div>
              <div className="bg-gray-800 text-white p-3 text-center rounded-lg shadow-md">
                <div className="text-sm font-bold">23 Days</div>
                <div className="text-xs">Duration</div>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="flex justify-between items-end gap-2 h-24">
              {[70, 60, 65, 55, 50, 45, 40, 35, 30, 45].map((height, index) => (
                <div 
                  key={index} 
                  className="bg-green-500 flex-1 rounded-t shadow-sm min-w-0" 
                  style={{height: `${(height / 70) * 80}px`}}
                ></div>
              ))}
            </div>
          </div>
        </div>

      </div>
        {/* WIR Status */}
        <div className="xl:col-span-3">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    
    {/* WIR STATUS */}
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h4 className="font-bold mb-6 text-gray-800 text-lg">WIR STATUS</h4>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-medium">POLICY</span>
          <span className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold shadow-md">112</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-medium">MINOR</span>
          <span className="font-bold text-gray-600 text-lg">0</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-medium">MAJOR</span>
          <span className="font-bold text-gray-600 text-lg">12</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-medium">FINDING</span>
          <span className="font-bold text-gray-600 text-lg">2</span>
        </div>
      </div>
    </div>

    {/* PHOTO GALLERY */}
    <div className="bg-blue-50 p-6 rounded-xl shadow-lg">
      <h4 className="font-bold text-center mb-4 text-gray-800">PHOTO GALLERY</h4>
      <div className="grid grid-cols-2 gap-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-gray-200 rounded-lg h-20 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
          >
            <span className="text-gray-500 text-sm">Photo {i}</span>
          </div>
        ))}
      </div>
    </div>

  </div>
</div>


      {/* Tables Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8 mt-6">
        {/* Material Approval Record */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-yellow-400 p-4">
            <h4 className="font-bold text-center text-gray-800 text-lg">Material Approval Record (MAR)</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-4 font-semibold text-left">Cumulative nos till previous day</th>
                  <th className="border p-4 font-semibold text-left">On the report date</th>
                  <th className="border p-4 font-semibold text-left">Detail of material tested on report date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-4 text-center font-bold">25</td>
                  <td className="border p-4 text-center font-bold">3</td>
                  <td className="border p-4">Steel bars, Concrete cubes, Cement</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Work Method Statement */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-yellow-400 p-4">
            <h4 className="font-bold text-center text-gray-800 text-lg">Work Method Statement (WMS)</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-4 font-semibold text-left">Cumulative nos till previous day</th>
                  <th className="border p-4 font-semibold text-left">Nos of WMS on the report date</th>
                  <th className="border p-4 font-semibold text-left">Planned WMS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-4 text-center font-bold">7</td>
                  <td className="border p-4 text-center font-bold">7</td>
                  <td className="border p-4">Form work WMS approval delayed due to shuttering scheme pending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SOPs Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-yellow-400 p-4">
            <h4 className="font-bold text-center text-gray-800 text-lg">SOP'S, ITP's & MS</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-green-100">
                  <th className="border p-4 font-semibold text-left">Cumulative docs published till previous day</th>
                  <th className="border p-4 font-semibold text-left">Published on report date</th>
                  <th className="border p-4 font-semibold text-left">Detail of document published on report date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-4 text-center font-bold">34</td>
                  <td className="border p-4 text-center font-bold">5</td>
                  <td className="border p-4">Concrete pouring SOP, Steel fixing ITP, Quality MS</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-yellow-400 p-4">
            <h4 className="font-bold text-center text-gray-800 text-lg">Project Learnings</h4>
          </div>
          <div className="p-6">
            <div className="text-sm text-gray-600 space-y-2">
              <p>• Implementation of digital quality checkpoints improved efficiency by 15%</p>
              <p>• Regular training sessions reduced rework incidents</p>
              <p>• Better coordination between teams enhanced overall project quality</p>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Concerns */}
      <div className="mb-8">
        <div className="bg-yellow-400 p-4 rounded-t-xl">
          <h4 className="font-bold text-center text-gray-800 text-lg">Critical concerns & sequence violations</h4>
        </div>
        <div className="bg-white border-x border-b border-gray-200 rounded-b-xl shadow-lg p-6">
          <div className="text-sm text-gray-600 space-y-3">
            <div className="flex items-start">
              <span className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">!</span>
              <div>
                <div className="font-semibold text-red-600">Concrete curing process deviation</div>
                <div className="text-gray-600">Insufficient water curing observed in Block B, Level 5</div>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">!</span>
              <div>
                <div className="font-semibold text-orange-600">Material delivery sequence issue</div>
                <div className="text-gray-600">Steel reinforcement delivered before concrete approval</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mb-8">
        <div className="bg-yellow-400 p-4 rounded-t-xl">
          <h4 className="font-bold text-center text-gray-800 text-lg">Recommendations for management</h4>
        </div>
        <div className="bg-white border-x border-b border-gray-200 rounded-b-xl shadow-lg p-6">
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold mr-4 mt-0.5 flex-shrink-0">1</span>
              <span className="text-gray-700 leading-relaxed">Implement a "Maker & Checker" system to ensure accountability and quality control at critical checkpoints. Houzer is to perform a duty of checker and not a maker.</span>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold mr-4 mt-0.5 flex-shrink-0">2</span>
              <span className="text-gray-700 leading-relaxed">Immediately deploy an adequate number of skilled manpower as per project schedule and workload.</span>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold mr-4 mt-0.5 flex-shrink-0">3</span>
              <span className="text-gray-700 leading-relaxed">Strengthen material inspection protocols and ensure proper sequencing of deliveries.</span>
            </div>
          </div>
        </div>
      </div>

        {/* Subcontractor Performance Review */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-blue-600 text-white p-4">
            <h4 className="font-bold text-center text-lg">SUBCONTRACTOR PERFORMANCE REVIEW</h4>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-6">
                <div className="text-sm font-bold mb-3 text-gray-800">QUALITY OF WORK • RE-WORK • PRODUCTIVITY</div>
                <div className="text-xs mb-4 text-gray-600">NCRs ISSUED • REWORK COST [INR] • Performance Rating</div>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-semibold">5 NCRs</span>
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">₹2.5L</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">85%</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xs mr-2 text-gray-600">Rate:</span>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">Good</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-bold mb-3 text-gray-800">CIVIL OVERALL RATING</div>
                <div className="text-xs mb-4 text-gray-600">Comprehensive performance assessment</div>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">Quality: A</span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-semibold">Safety: B+</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">Timeline: A-</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xs mr-2 text-gray-600">Overall:</span>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">Good</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* Material Inspection Record */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-blue-600 text-white p-4">
            <h4 className="font-bold text-center text-lg">MATERIAL INSPECTION RECORD</h4>
          </div>
          <div className="p-6">
            <div className="text-right text-sm mb-6 text-gray-500">Report Date: July 26, 2025</div>
            
            <div className="flex justify-center mb-8">
              <div className="relative w-28 h-28">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
                  <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#22c55e" strokeWidth="4" strokeDasharray="80 20"></circle>
                  <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#ef4444" strokeWidth="4" strokeDasharray="20 80" strokeDashoffset="-80"></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-800">80%</div>
                    <div className="text-sm text-gray-600">Pass Rate</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Samples Tested:</span>
                <span className="font-bold">15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Passed:</span>
                <span className="font-bold text-green-600">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Failed:</span>
                <span className="font-bold text-red-600">3</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="text-sm font-bold mb-4 text-gray-800">Test Type Breakdown</div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-sm">
                    <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
                    Concrete Strength
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="bg-green-400 h-2 w-16 rounded"></div>
                    <span className="text-xs font-semibold">8/10</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center text-sm">
                    <span className="w-3 h-3 bg-gray-500 rounded-full mr-3"></span>
                    Steel Reinforcement
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="bg-yellow-400 h-2 w-12 rounded"></div>
                    <span className="text-xs font-semibold">4/5</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <span className="text-white text-xs">✓</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-green-800 mb-1">Overall Status: Satisfactory</div>
                  <div className="text-xs text-green-700">Refer to detailed test reports for specific values and non-conformities</div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Testing Agency:</span>
                <span className="font-medium">TUV SUD India</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Certificate No:</span>
                <span className="font-medium">MIR-2025-789</span>
              </div>
            </div>
          </div>
        </div>
      {/* Bottom Performance Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
  
  {/* PROJECT COST REPORTS (REWORK COSTS) */}
  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
    <div className="bg-orange-100 border-l-4 border-orange-500 p-4">
      <h4 className="font-bold text-center text-sm text-gray-800">
        PROJECT COST REPORTS (REWORK COSTS)
      </h4>
    </div>
    <div className="p-4 text-sm space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-gray-600">Total Rework Cost:</span>
        <span className="font-bold text-red-600">₹4.2L</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-gray-600">This Month:</span>
        <span className="font-bold text-orange-600">₹1.8L</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-gray-600">Budget Impact:</span>
        <span className="font-bold text-gray-800">2.1%</span>
      </div>
      <div className="mt-4">
        <div className="text-xs font-bold mb-2 text-gray-800">MAJOR COST ITEMS</div>
        <div className="text-xs space-y-1 text-gray-600">
          <div>• Concrete patch repairs: ₹2.1L</div>
          <div>• Steel rework: ₹1.5L</div>
          <div>• Formwork adjustments: ₹0.6L</div>
        </div>
      </div>
    </div>
  </div>

  {/* COST ANALYSIS BY DISCIPLINE */}
  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
    <div className="bg-blue-600 text-white p-4">
      <h4 className="font-bold text-center text-sm">COST ANALYSIS BY DISCIPLINE</h4>
    </div>
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Civil Works:</span>
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">₹2.8L</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">MEP Works:</span>
        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">₹0.9L</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Finishing:</span>
        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">₹0.5L</span>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="text-xs text-gray-600 mb-1">Cost Efficiency Rating</div>
          <div className="text-lg font-bold text-green-600">B+</div>
        </div>
      </div>
    </div>
  </div>

  {/* ACTIVITIES ONGOING */}
  <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-lg">
    <h4 className="font-bold text-center mb-4 text-gray-800 border-b border-gray-200 pb-2">
      ACTIVITIES ONGOING
    </h4>
    <div className="text-sm space-y-3">
      {[ 
        {
          title: "Concrete Casting - 8th Floor B1",
          progress: "75%",
          date: "July 28",
        },
        {
          title: "Block Works - 4th & 5th Floors B1",
          progress: "60%",
          date: "July 30",
        },
        {
          title: "MEP Rough-in - 6th Floor",
          progress: "45%",
          date: "Aug 2",
        },
      ].map((item, i) => (
        <div className="flex items-start" key={i}>
          <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
            {i + 1}
          </span>
          <div>
            <div className="font-semibold text-gray-800">{item.title}</div>
            <div className="text-xs text-gray-600 mt-1">
              Progress: {item.progress} | Est. Completion: {item.date}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>

</div>

    </div>
  )
}

export default Dashboard



// import React from 'react';
// import { Clock, Users, User, Building, CheckCircle, XCircle, AlertCircle, Target, Calendar, BarChart3, TrendingUp } from 'lucide-react';

// const Dashboard = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 lg:p-6">
//       {/* Header */}
//       <div className="bg-white rounded-xl shadow-xl border-l-4 border-blue-600 p-6 mb-8">
//         <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
//           <div className="flex items-center space-x-4">
//             <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-700 rounded-lg flex items-center justify-center shadow-lg">
//               <div className="text-white text-center">
//                 <div className="w-12 h-1 bg-blue-500 mb-1 rounded"></div>
//                 <div className="text-xs font-bold">AURA</div>
//               </div>
//             </div>
//             <div>
//               <h1 className="text-2xl lg:text-3xl font-bold text-blue-700">Daily Quality Report</h1>
//               <p className="text-gray-600 text-sm">Construction Quality Management System</p>
//             </div>
//           </div>
//           <div className="text-center lg:text-right">
//             <div className="text-xl font-bold text-gray-800">HOUZER</div>
//             <div className="text-sm text-gray-600">Quality Assurance Partner</div>
//           </div>
//         </div>
//       </div>

//       {/* Project Information Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
//         <div className="bg-white p-6 border-l-4 border-blue-500 shadow-lg rounded-r-xl hover:shadow-xl transition-all duration-300">
//           <div className="flex items-center space-x-3">
//             <Building className="w-8 h-8 text-blue-500" />
//             <div>
//               <div className="font-semibold text-gray-600 text-sm">Project Name</div>
//               <div className="text-lg font-bold text-gray-800">The Estate Residences</div>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white p-6 border-l-4 border-green-500 shadow-lg rounded-r-xl hover:shadow-xl transition-all duration-300">
//           <div className="flex items-center space-x-3">
//             <Target className="w-8 h-8 text-green-500" />
//             <div>
//               <div className="font-semibold text-gray-600 text-sm">Location</div>
//               <div className="text-lg font-bold text-gray-800">Sector-63A, Gurugram</div>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white p-6 border-l-4 border-yellow-500 shadow-lg rounded-r-xl hover:shadow-xl transition-all duration-300">
//           <div className="flex items-center space-x-3">
//             <Calendar className="w-8 h-8 text-yellow-500" />
//             <div>
//               <div className="font-semibold text-gray-600 text-sm">Report Date</div>
//               <div className="text-lg font-bold text-blue-600">26-Jul-25</div>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white p-6 border-l-4 border-purple-500 shadow-lg rounded-r-xl hover:shadow-xl transition-all duration-300">
//           <div className="flex items-center space-x-3">
//             <User className="w-8 h-8 text-purple-500" />
//             <div>
//               <div className="font-semibold text-gray-600 text-sm">Prepared By</div>
//               <div className="text-lg font-bold text-gray-800">Ajay</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Dashboard */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        
//         {/* SOCM Dashboard */}
//         <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-2xl">
//           <h3 className="text-xl font-bold text-center mb-6 text-cyan-300">SOCM Dashboard</h3>
          
//           {/* Main Metrics */}
//           <div className="grid grid-cols-2 gap-4 mb-6">
//             <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-4 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="text-xs mb-2 opacity-90">Cumulative recorded till previous day</div>
//               <div className="text-3xl font-bold">11</div>
//             </div>
//             <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="text-xs mb-2 opacity-90">Closed till previous day</div>
//               <div className="text-3xl font-bold">3</div>
//             </div>
//             <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-4 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="text-xs mb-2 opacity-90">Based on report data</div>
//               <div className="text-3xl font-bold">0</div>
//             </div>
//             <div className="bg-gradient-to-r from-red-500 to-red-600 p-4 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="text-xs mb-2 opacity-90">Open on report date</div>
//               <div className="text-3xl font-bold">8</div>
//             </div>
//           </div>

//           {/* SOCM Ageing Analysis */}
//           <div className="mb-6">
//             <h4 className="text-center font-bold mb-4 text-cyan-300">SOCM AGEING ANALYSIS</h4>
//             <div className="grid grid-cols-3 gap-2 mb-4">
//               <div className="bg-green-600 p-3 text-center rounded-lg shadow-md">
//                 <div className="text-xs mb-1">Less than 7 days</div>
//                 <div className="text-xl font-bold">0</div>
//               </div>
//               <div className="bg-yellow-600 p-3 text-center rounded-lg shadow-md">
//                 <div className="text-xs mb-1">7-30 days</div>
//                 <div className="text-xl font-bold">0</div>
//               </div>
//               <div className="bg-red-600 p-3 text-center rounded-lg shadow-md">
//                 <div className="text-xs mb-1">30+ days</div>
//                 <div className="text-xl font-bold">0</div>
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-2">
//               <div className="bg-gray-600 p-3 text-center rounded-lg shadow-md">
//                 <div className="text-xs mb-1">Greater than 7 days less than 30 days</div>
//                 <div className="text-xl font-bold">0</div>
//               </div>
//               <div className="bg-red-700 p-3 text-center rounded-lg shadow-md">
//                 <div className="text-xs mb-1">SOCM Converted to NCRs %</div>
//                 <div className="text-xl font-bold">0</div>
//               </div>
//             </div>
//           </div>

//           {/* Circular Progress */}
//           <div className="flex justify-center">
//             <div className="relative w-20 h-20">
//               <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
//                 <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#374151" strokeWidth="3"></circle>
//                 <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#06b6d4" strokeWidth="3" 
//                         strokeDasharray="16 84" strokeDashoffset="0"></circle>
//               </svg>
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <span className="text-lg font-bold">16%</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* NCRs Dashboard */}
//         <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-2xl">
//           <h3 className="text-xl font-bold text-center mb-6 text-cyan-300">NCRs Dashboard</h3>
          
//           {/* NCR Metrics with Icons */}
//           <div className="grid grid-cols-2 gap-4 mb-6">
//             <div className="text-center">
//               <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
//                 <CheckCircle className="w-8 h-8" />
//               </div>
//               <div className="text-xs mb-2 opacity-90">Cumulative till previous day</div>
//               <div className="text-2xl font-bold text-teal-400">9</div>
//             </div>
//             <div className="text-center">
//               <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
//                 <CheckCircle className="w-8 h-8" />
//               </div>
//               <div className="text-xs mb-2 opacity-90">Closed today</div>
//               <div className="text-2xl font-bold text-green-400">2</div>
//             </div>
//             <div className="text-center">
//               <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
//                 <AlertCircle className="w-8 h-8" />
//               </div>
//               <div className="text-xs mb-2 opacity-90">In progress</div>
//               <div className="text-2xl font-bold text-yellow-400">0</div>
//             </div>
//             <div className="text-center">
//               <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
//                 <XCircle className="w-8 h-8" />
//               </div>
//               <div className="text-xs mb-2 opacity-90">Open NCRs</div>
//               <div className="text-2xl font-bold text-red-400">7</div>
//             </div>
//           </div>

//           {/* NCR Ageing Analysis */}
//           <div className="mb-6">
//             <h4 className="text-center font-bold mb-4 text-cyan-300">NCR AGEING ANALYSIS</h4>
//             <div className="grid grid-cols-3 gap-2 mb-4">
//               <div className="bg-gradient-to-r from-green-600 to-green-700 p-3 text-center rounded-lg shadow-md">
//                 <div className="text-xs mb-1">Less than 30</div>
//                 <div className="text-xl font-bold">0</div>
//               </div>
//               <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 p-3 text-center rounded-lg shadow-md">
//                 <div className="text-xs mb-1">30-60 days</div>
//                 <div className="text-xl font-bold">0</div>
//               </div>
//               <div className="bg-gradient-to-r from-red-600 to-red-700 p-3 text-center rounded-lg shadow-md">
//                 <div className="text-xs mb-1">60+ days</div>
//                 <div className="text-xl font-bold">0</div>
//               </div>
//             </div>
//             <div className="bg-gradient-to-r from-red-600 to-red-700 p-3 text-center rounded-lg shadow-md">
//               <div className="text-sm font-bold">Open NCRs %</div>
//             </div>
//           </div>

//           {/* Circular Progress */}
//           <div className="flex justify-center">
//             <div className="relative w-20 h-20">
//               <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
//                 <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#374151" strokeWidth="3"></circle>
//                 <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#ef4444" strokeWidth="3" 
//                         strokeDasharray="19 81" strokeDashoffset="0"></circle>
//               </svg>
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <span className="text-lg font-bold">19%</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Training & Mockup Activities */}
//         <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-2xl">
//           <h3 className="text-xl font-bold text-center mb-6 text-cyan-300">Training & Mockup Activities</h3>
          
//           {/* Training Record */}
//           <div className="mb-6">
//             <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-4 rounded-xl mb-4 shadow-lg">
//               <h4 className="font-bold text-center text-gray-800">TRAINING RECORD</h4>
//             </div>
//             <div className="space-y-4 text-sm">
//               <div className="flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <Clock className="w-5 h-5 text-cyan-400" />
//                   <span>Cumulative Hours</span>
//                 </div>
//                 <span className="text-xl font-bold text-cyan-400">120</span>
//               </div>
//               <div className="flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <Users className="w-5 h-5 text-green-400" />
//                   <span>Staff Covered</span>
//                 </div>
//                 <span className="text-xl font-bold text-green-400">25</span>
//               </div>
//               <div className="flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <User className="w-5 h-5 text-blue-400" />
//                   <span>Hours/Person</span>
//                 </div>
//                 <span className="text-xl font-bold text-blue-400">4.8</span>
//               </div>
//             </div>
//           </div>
          
//           {/* Mockup Section */}
//           <div className="mb-6">
//             <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-4 rounded-xl mb-4 shadow-lg">
//               <h4 className="font-bold text-center text-gray-800">MOCK UP</h4>
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <div className="text-center p-4 bg-white bg-opacity-10 rounded-xl">
//                 <div className="text-xs mb-2">Cumulative No. of Report Date</div>
//                 <div className="text-3xl font-bold text-yellow-400">1</div>
//               </div>
//               <div className="text-center p-4 bg-white bg-opacity-10 rounded-xl">
//                 <div className="text-xs mb-2">No. of Mockup on Report Date</div>
//                 <div className="text-3xl font-bold text-yellow-400">1</div>
//               </div>
//             </div>
//           </div>

//           {/* Training Topics */}
//           <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-4 rounded-xl text-gray-800 shadow-lg">
//             <h5 className="font-bold text-center mb-3">TOPICS COVERED IN TRAINING</h5>
//             <div className="text-xs space-y-2">
//               <div className="border-b border-gray-600 pb-2">Quality control procedures and standards</div>
//               <div className="border-b border-gray-600 pb-2">Safety protocols and emergency procedures</div>
//               <div className="border-b border-gray-600 pb-2">Material handling and storage guidelines</div>
//               <div>Documentation and reporting requirements</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Concrete Casting & WIR Section */}
//       <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 mb-8">
        
//         {/* Concrete Casting Record */}
//         <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-2xl">
//           <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-4 rounded-xl mb-6 shadow-lg">
//             <h4 className="font-bold text-center text-gray-800">CONCRETE CASTING RECORD</h4>
//           </div>
          
//           <div className="grid grid-cols-1 gap-4 mb-6">
//             <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-800 p-3 rounded-lg text-center text-sm font-bold shadow-md">
//               CUMULATIVE QUANTITY TILL REPORT DATE
//             </div>
//             <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-800 p-3 rounded-lg text-center text-sm font-bold shadow-md">
//               CONCRETE STRENGTH RECORD
//             </div>
//           </div>

//           <div className="space-y-4 text-sm mb-6">
//             <div className="flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-lg">
//               <div className="flex items-center space-x-3">
//                 <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
//                 <span>Cumulative Qty</span>
//               </div>
//               <span className="text-lg font-bold">2,450 m³</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-lg">
//               <div className="flex items-center space-x-3">
//                 <div className="w-3 h-3 bg-green-400 rounded-full"></div>
//                 <span>Current Month</span>
//               </div>
//               <span className="text-lg font-bold">180 m³</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-white bg-opacity-10 rounded-lg">
//               <div className="flex items-center space-x-3">
//                 <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
//                 <span>Report Date</span>
//               </div>
//               <span className="text-lg font-bold">25 m³</span>
//             </div>
//           </div>

//           <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-4 rounded-xl mb-6 shadow-lg">
//             <h5 className="font-bold text-center text-gray-800 text-sm">PROJECT AVERAGE DAILY CONCRETING</h5>
//           </div>

//           <div className="text-center">
//             <div className="text-sm mb-2 text-cyan-300">CURRENT MONTH AVERAGE</div>
//             <div className="text-5xl font-bold text-white mb-2">59</div>
//             <div className="text-sm text-gray-400">m³/day</div>
//           </div>
//         </div>

//         {/* Work Inspection Record */}
//         <div className="xl:col-span-2">
//           <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-6 rounded-t-2xl shadow-lg">
//             <h3 className="font-bold text-center text-gray-800 text-xl">Work Inspection Record (WIR)</h3>
//           </div>
//           <div className="bg-white p-6 rounded-b-2xl shadow-2xl">
//             <div className="mb-8">
//               <div className="bg-gradient-to-r from-blue-100 to-blue-200 p-4 rounded-xl mb-6">
//                 <h4 className="font-bold text-center text-gray-800 text-lg">INSPECTION SUMMARY</h4>
//                 <p className="text-center text-gray-600 text-sm mt-2">No. of inspections done per discipline</p>
//               </div>
              
//               {/* Inspection Chart */}
//               <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//                 <div className="text-center">
//                   <div className="bg-gradient-to-t from-blue-500 to-blue-600 w-full h-24 mb-4 rounded-xl shadow-lg flex items-end justify-center relative overflow-hidden">
//                     <div className="bg-blue-400 w-8 h-20 rounded-t-lg shadow-md"></div>
//                     <div className="absolute top-2 left-2 text-xs font-bold">64</div>
//                   </div>
//                   <div className="font-bold text-gray-800">Civil</div>
//                 </div>
//                 <div className="text-center">
//                   <div className="bg-gradient-to-t from-green-500 to-green-600 w-full h-24 mb-4 rounded-xl shadow-lg flex items-end justify-center relative overflow-hidden">
//                     <div className="bg-green-400 w-8 h-16 rounded-t-lg shadow-md"></div>
//                     <div className="absolute top-2 left-2 text-xs font-bold">43</div>
//                   </div>
//                   <div className="font-bold text-gray-800">MEP</div>
//                 </div>
//                 <div className="text-center">
//                   <div className="bg-gradient-to-t from-purple-500 to-purple-600 w-full h-24 mb-4 rounded-xl shadow-lg flex items-end justify-center relative overflow-hidden">
//                     <div className="bg-purple-400 w-8 h-20 rounded-t-lg shadow-md"></div>
//                     <div className="absolute top-2 left-2 text-xs font-bold">86</div>
//                   </div>
//                   <div className="font-bold text-gray-800">Finishing</div>
//                 </div>
//                 <div className="text-center">
//                   <div className="relative w-24 h-24 mx-auto mb-4">
//                     <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
//                       <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#e5e7eb" strokeWidth="4"></circle>
//                       <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="4" 
//                               strokeDasharray="75 25" strokeDashoffset="0"></circle>
//                     </svg>
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <span className="text-lg font-bold text-gray-800">75%</span>
//                     </div>
//                   </div>
//                   <div className="font-bold text-gray-800">Pass Rate</div>
//                 </div>
//               </div>
//             </div>

//             {/* Timeline */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//               <div className="bg-gray-800 text-white p-4 text-center rounded-xl shadow-lg">
//                 <div className="text-lg font-bold">1 DEC 20</div>
//                 <div className="text-xs opacity-75">Start Date</div>
//               </div>
//               <div className="bg-gray-800 text-white p-4 text-center rounded-xl shadow-lg">
//                 <div className="text-lg font-bold">26 DEC 20</div>
//                 <div className="text-xs opacity-75">End Date</div>
//               </div>
//               <div className="bg-gray-800 text-white p-4 text-center rounded-xl shadow-lg">
//                 <div className="text-lg font-bold">23 Days</div>
//                 <div className="text-xs opacity-75">Duration</div>
//               </div>
//             </div>

//             {/* Progress Chart */}
//             <div className="bg-gray-50 p-4 rounded-xl">
//               <div className="flex justify-between items-end h-32 gap-1">
//                 {[70, 85, 65, 90, 75, 80, 70, 85, 60, 95].map((height, index) => (
//                   <div 
//                     key={index} 
//                     className="bg-gradient-to-t from-green-500 to-green-400 flex-1 rounded-t-lg shadow-sm hover:shadow-md transition-all duration-300" 
//                     style={{height: `${(height / 100) * 100}px`}}
//                   ></div>
//                 ))}
//               </div>
//               <div className="text-center mt-2 text-gray-600 text-sm">Daily Inspection Progress</div>
//             </div>
//           </div>
//         </div>

//         {/* WIR Status & Quality Score */}
//         <div className="space-y-6">
//           {/* Project Overall Quality Score */}
//           <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//             <div className="bg-gray-800 text-white p-4">
//               <h3 className="text-center font-bold">Project Overall Quality Score</h3>
//             </div>
//             <div className="p-6">
//               <div className="flex justify-center mb-6">
//                 <div className="relative w-32 h-32">
//                   <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
//                     <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#ef4444" strokeWidth="3" strokeDasharray="20 80"></circle>
//                     <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#eab308" strokeWidth="3" strokeDasharray="20 80" strokeDashoffset="-20"></circle>
//                     <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#22c55e" strokeWidth="3" strokeDasharray="60 40" strokeDashoffset="-40"></circle>
//                   </svg>
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <div className="text-center">
//                       <div className="text-2xl font-bold text-gray-800">61%</div>
//                       <div className="text-xs text-gray-600">Quality</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="space-y-3 text-sm">
//                 <div className="flex justify-between items-center">
//                   <span className="flex items-center">
//                     <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
//                     Excellent
//                   </span>
//                   <span className="font-bold">60%</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="flex items-center">
//                     <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
//                     Good
//                   </span>
//                   <span className="font-bold">20%</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="flex items-center">
//                     <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
//                     Needs Improvement
//                   </span>
//                   <span className="font-bold">20%</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* WIR Status */}
//           <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl shadow-xl overflow-hidden">
//             <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
//               <h4 className="font-bold text-center">WIR STATUS</h4>
//             </div>
//             <div className="p-6">
//               <div className="space-y-4">
//                 <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-md">
//                   <span className="font-semibold text-gray-700">MINOR</span>
//                   <span className="font-bold text-gray-800 text-lg">0</span>
//                 </div>
//                 <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-md">
//                   <span className="font-semibold text-gray-700">MAJOR</span>
//                   <span className="font-bold text-gray-800 text-lg">12</span>
//                 </div>
//                 <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-md">
//                   <span className="font-semibold text-gray-700">FINDING</span>
//                   <span className="font-bold text-gray-800 text-lg">2</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Tables Section */}
//       <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
        
//         {/* Material Approval Record */}
//         <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-6">
//             <h4 className="font-bold text-center text-gray-800 text-xl">Material Approval Record (MAR)</h4>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-gray-100">
//                   <th className="border border-gray-300 p-4 font-semibold text-left text-sm">Cumulative nos till previous day</th>
//                   <th className="border border-gray-300 p-4 font-semibold text-left text-sm">On the report date</th>
//                   <th className="border border-gray-300 p-4 font-semibold text-left text-sm">Detail of material tested on report date</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td className="border border-gray-300 p-4 text-center font-bold text-lg">#REF!</td>
//                   <td className="border border-gray-300 p-4 text-center font-bold text-lg">#REF!</td>
//                   <td className="border border-gray-300 p-4 text-gray-600">Steel bars, Concrete cubes, Cement testing</td>
//                 </tr>
//                 <tr>
//                   <td className="border border-gray-300 p-6"></td>
//                   <td className="border border-gray-300 p-6"></td>
//                   <td className="border border-gray-300 p-6"></td>
//                 </tr>
//                 <tr>
//                   <td className="border border-gray-300 p-6"></td>
//                   <td className="border border-gray-300 p-6"></td>
//                   <td className="border border-gray-300 p-6"></td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Work Method Statement */}
//         <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-6">
//             <h4 className="font-bold text-center text-gray-800 text-xl">Work Method Statement (WMS)</h4>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-gray-100">
//                   <th className="border border-gray-300 p-4 font-semibold text-left text-sm">Cumulative nos till previous day</th>
//                   <th className="border border-gray-300 p-4 font-semibold text-left text-sm">Nos of WMS on report date</th>
//                   <th className="border border-gray-300 p-4 font-semibold text-left text-sm">Planned WMS</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td className="border border-gray-300 p-4 text-center font-bold text-lg">7</td>
//                   <td className="border border-gray-300 p-4 text-center font-bold text-lg">7</td>
//                   <td className="border border-gray-300 p-4 text-gray-600">Form work WMS approval delayed due to shuttering scheme pending, end of BLK team</td>
//                 </tr>
//                 <tr>
//                   <td className="border border-gray-300 p-6"></td>
//                   <td className="border border-gray-300 p-6"></td>
//                   <td className="border border-gray-300 p-6"></td>
//                 </tr>
//                 <tr>
//                   <td className="border border-gray-300 p-6"></td>
//                   <td className="border border-gray-300 p-6"></td>
//                   <td className="border border-gray-300 p-6"></td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       {/* SOPs and Project Learnings */}
//       <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
        
//         {/* SOPs, ITPs & MS */}
//         <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-6">
//             <h4 className="font-bold text-center text-gray-800 text-xl">SOP's, ITP's & MS</h4>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr>
//                   <th className="bg-green-200 border border-gray-300 p-4 font-semibold text-center text-sm">Cumulative docs published till previous day</th>
//                   <th className="bg-yellow-100 border border-gray-300 p-4 font-semibold text-center text-sm">Published on report date</th>
//                   <th className="bg-yellow-50 border border-gray-300 p-4 font-semibold text-center text-sm">Detail of document published on report date</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td className="border border-gray-300 p-4 text-center font-bold text-xl text-blue-600">34</td>
//                   <td className="border border-gray-300 p-4 text-center font-bold text-xl text-green-600">5</td>
//                   <td className="border border-gray-300 p-4 text-gray-700">
//                     1. Concrete pouring SOP<br />
//                     2. Steel fixing ITP<br />
//                     3. Quality Management System
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Project Learnings */}
//         <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-6">
//             <h4 className="font-bold text-center text-gray-800 text-xl">Project Learnings</h4>
//           </div>
//           <div className="p-6">
//             <div className="space-y-4">
//               <div className="flex items-start space-x-3">
//                 <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
//                 <p className="text-gray-700">Implementation of digital quality checkpoints improved inspection efficiency by 15%</p>
//               </div>
//               <div className="flex items-start space-x-3">
//                 <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
//                 <p className="text-gray-700">Regular training sessions significantly reduced rework incidents and improved team competency</p>
//               </div>
//               <div className="flex items-start space-x-3">
//                 <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
//                 <p className="text-gray-700">Better coordination between teams enhanced overall project quality metrics</p>
//               </div>
//               <div className="flex items-start space-x-3">
//                 <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
//                 <p className="text-gray-700">Early identification of material non-conformances prevented major delays</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Critical Concerns */}
//       <div className="mb-8">
//         <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-t-2xl shadow-lg">
//           <h4 className="font-bold text-center text-white text-xl flex items-center justify-center space-x-2">
//             <AlertCircle className="w-6 h-6" />
//             <span>Critical Concerns & Sequence Violations</span>
//           </h4>
//         </div>
//         <div className="bg-white rounded-b-2xl shadow-2xl p-6">
//           <div className="space-y-6">
//             <div className="flex items-start space-x-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
//               <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">!</div>
//               <div>
//                 <div className="font-bold text-red-700 mb-2">Concrete Curing Process Deviation</div>
//                 <div className="text-gray-700">Insufficient water curing observed in Block B, Level 5. Immediate corrective action required.</div>
//               </div>
//             </div>
//             <div className="flex items-start space-x-4 p-4 bg-orange-50 border-l-4 border-orange-500 rounded-lg">
//               <div className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">!</div>
//               <div>
//                 <div className="font-bold text-orange-700 mb-2">Material Delivery Sequence Issue</div>
//                 <div className="text-gray-700">Steel reinforcement delivered before concrete mix approval completion.</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Recommendations */}
//       <div className="mb-8">
//         <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl shadow-lg">
//           <h4 className="font-bold text-center text-white text-xl flex items-center justify-center space-x-2">
//             <TrendingUp className="w-6 h-6" />
//             <span>Recommendations for Management</span>
//           </h4>
//         </div>
//         <div className="bg-white rounded-b-2xl shadow-2xl p-6">
//           <div className="space-y-6">
//             <div className="flex items-start space-x-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
//               <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold flex-shrink-0">1</div>
//               <div className="text-gray-700 leading-relaxed">
//                 <span className="font-semibold text-blue-700">Implement "Maker & Checker" System:</span> Ensure accountability and quality control at critical checkpoints. Houzer should perform checker duties, not maker functions.
//               </div>
//             </div>
//             <div className="flex items-start space-x-4 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
//               <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold flex-shrink-0">2</div>
//               <div className="text-gray-700 leading-relaxed">
//                 <span className="font-semibold text-green-700">Deploy Adequate Skilled Manpower:</span> Immediately increase skilled workforce allocation as per project schedule and current workload requirements.
//               </div>
//             </div>
//             <div className="flex items-start space-x-4 p-4 bg-purple-50 border-l-4 border-purple-500 rounded-lg">
//               <div className="bg-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold flex-shrink-0">3</div>
//               <div className="text-gray-700 leading-relaxed">
//                 <span className="font-semibold text-purple-700">Strengthen Material Inspection:</span> Enhance protocols and ensure proper sequencing of material deliveries and approvals.
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Performance Sections */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* Subcontractor Performance Review */}
//         <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
//             <h4 className="font-bold text-center text-lg">SUBCONTRACTOR PERFORMANCE REVIEW</h4>
//           </div>
//           <div className="p-6">
//             <div className="space-y-6">
//               <div className="border-b border-gray-200 pb-6">
//                 <div className="text-lg font-bold mb-4 text-gray-800">QUALITY METRICS</div>
//                 <div className="text-sm mb-4 text-gray-600">NCRs Issued • Rework Cost • Performance Rating</div>
//                 <div className="grid grid-cols-1 gap-3">
//                   <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
//                     <span className="text-sm font-medium">NCRs Issued:</span>
//                     <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full font-bold">5</span>
//                   </div>
//                   <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
//                     <span className="text-sm font-medium">Rework Cost:</span>
//                     <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-bold">₹2.5L</span>
//                   </div>
//                   <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
//                     <span className="text-sm font-medium">Performance Rating:</span>
//                     <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-bold">85%</span>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <div className="text-lg font-bold mb-4 text-gray-800">CIVIL OVERALL RATING</div>
//                 <div className="grid grid-cols-1 gap-3">
//                   <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
//                     <span className="text-sm font-medium">Quality Grade:</span>
//                     <span className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold">A</span>
//                   </div>
//                   <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
//                     <span className="text-sm font-medium">Safety Grade:</span>
//                     <span className="bg-purple-500 text-white px-4 py-2 rounded-full font-bold">B+</span>
//                   </div>
//                   <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
//                     <span className="text-sm font-medium">Timeline Grade:</span>
//                     <span className="bg-green-500 text-white px-4 py-2 rounded-full font-bold">A-</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Material Inspection Record */}
//         <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//           <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
//             <h4 className="font-bold text-center text-lg">MATERIAL INSPECTION RECORD</h4>
//           </div>
//           <div className="p-6">
//             <div className="text-right text-sm mb-6 text-gray-500">April 24, 2024</div>
            
//             {/* Main Chart */}
//             <div className="flex justify-center mb-8">
//               <div className="relative w-32 h-32">
//                 <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
//                   <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#22c55e" strokeWidth="4" strokeDasharray="80 20"></circle>
//                   <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#ef4444" strokeWidth="4" strokeDasharray="20 80" strokeDashoffset="-80"></circle>
//                 </svg>
//                 <div className="absolute inset-0 flex items-center justify-center">
//                     <div className="text-center">
//                       <div className="text-2xl font-bold text-gray-800">80%</div>
//                       <div className="text-xs text-gray-600">Pass Rate</div>
//                     </div>
//                   </div>
//               </div>
//             </div>

//             {/* Test Summary */}
//             <div className="grid grid-cols-2 gap-4 mb-6">
//               <div className="bg-blue-50 p-4 text-center border border-blue-200 rounded-xl">
//                 <div className="text-sm text-gray-600 mb-1">Total Samples Tested</div>
//                 <div className="text-2xl font-bold text-blue-600">5</div>
//               </div>
//               <div className="bg-red-50 p-4 text-center border border-red-200 rounded-xl">
//                 <div className="text-sm text-gray-600 mb-1">Non Confirming Samples</div>
//                 <div className="text-2xl font-bold text-red-600">5</div>
//               </div>
//             </div>

//             {/* Test Type Breakdown */}
//             <div className="mb-6">
//               <h5 className="font-bold mb-4 text-gray-800">Test Type Breakdown</h5>
//               <div className="space-y-4">
//                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border-l-4 border-blue-500">
//                   <div className="flex items-center space-x-3">
//                     <BarChart3 className="w-5 h-5 text-blue-500" />
//                     <span className="font-medium">Concrete Strength</span>
//                   </div>
//                   <div className="flex items-center space-x-3">
//                     <div className="bg-green-400 h-2 w-16 rounded-full"></div>
//                     <span className="text-sm font-bold">8/10</span>
//                   </div>
//                 </div>
//                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border-l-4 border-gray-500">
//                   <div className="flex items-center space-x-3">
//                     <Target className="w-5 h-5 text-gray-500" />
//                     <span className="font-medium">Steel Reinforcement</span>
//                   </div>
//                   <div className="flex items-center space-x-3">
//                     <div className="bg-yellow-400 h-2 w-12 rounded-full"></div>
//                     <span className="text-sm font-bold">4/5</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Status */}
//             <div className="bg-green-50 border border-green-200 p-4 rounded-xl mb-4">
//               <div className="flex items-center space-x-3">
//                 <CheckCircle className="w-6 h-6 text-green-600" />
//                 <div>
//                   <div className="text-lg font-bold text-green-800">Overall Status: Satisfactory</div>
//                   <div className="text-sm text-green-700">Refer to detailed test reports for specific values and non-conformities</div>
//                 </div>
//               </div>
//             </div>

//             {/* Testing Details */}
//             <div className="bg-gray-50 p-4 rounded-xl">
//               <div className="grid grid-cols-1 gap-2 text-sm">
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Testing Agency:</span>
//                   <span className="font-semibold">3rd Party Lab Name</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Site:</span>
//                   <span className="font-semibold">Project Name/Location</span>
//                 </div>
//               </div>
//             </div>

//             {/* Status Legend */}
//             <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-semibold">
//               <div className="bg-green-200 text-green-900 py-2 text-center rounded border">Approved</div>
//               <div className="bg-yellow-200 text-yellow-900 py-2 text-center rounded border">TPI Awaited</div>
//               <div className="bg-orange-300 text-orange-900 py-2 text-center rounded border">On Hold</div>
//               <div className="bg-red-400 text-red-900 py-2 text-center rounded border">Rejected</div>
//             </div>
//           </div>
//         </div>

//         {/* Right Column - Site Observations & Activities */}
//         <div className="space-y-6">
          
//           {/* Site Observations */}
//           <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//             <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white p-4">
//               <h4 className="font-bold text-center">SITE OBSERVATIONS</h4>
//             </div>
//             <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-4">
//               <h5 className="font-bold text-center text-gray-800">Good Practice Implemented</h5>
//             </div>
//             <div className="p-6">
//               <ul className="space-y-3">
//                 <li className="flex items-start space-x-3">
//                   <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
//                   <span className="text-gray-700">Proper Waste Disposal procedures being followed</span>
//                 </li>
//                 <li className="flex items-start space-x-3">
//                   <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
//                   <span className="text-gray-700">Safety equipment usage compliance maintained</span>
//                 </li>
//               </ul>
              
//               <div className="mt-6 p-4 bg-gray-100 rounded-xl">
//                 <div className="bg-gray-300 rounded-lg h-32 flex items-center justify-center mb-3">
//                   <span className="text-gray-600">Site Photo Placeholder</span>
//                 </div>
//                 <p className="text-sm text-center text-gray-600">Exposed rebar observed in section 86</p>
//               </div>
//             </div>
//           </div>

//           {/* Photo Gallery */}
//           <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//             <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white p-4">
//               <h4 className="font-bold text-center">PHOTO GALLERY</h4>
//             </div>
//             <div className="p-4">
//               <div className="grid grid-cols-2 gap-3">
//                 {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
//                   <div key={i} className="bg-gray-200 rounded-lg h-20 flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer">
//                     <span className="text-gray-500 text-sm">Photo {i}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Project Cost Reports */}
//           <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//             <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4">
//               <h4 className="font-bold text-center text-sm">PROJECT COST REPORTS</h4>
//               <p className="text-center text-xs opacity-90">(For Rework Costs)</p>
//             </div>
//             <div className="p-4">
//               <div className="text-center mb-4">
//                 <div className="bg-gray-200 rounded-lg h-24 flex items-center justify-center">
//                   <span className="text-gray-500">Cost Chart</span>
//                 </div>
//               </div>
//               <div className="space-y-3 text-sm">
//                 <div className="flex justify-between items-center">
//                   <span className="text-gray-600">Total Rework Cost:</span>
//                   <span className="font-bold text-red-600 text-lg">₹4.2L</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="text-gray-600">Budget Impact:</span>
//                   <span className="font-bold text-orange-600">2.1%</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Project Cost by Discipline */}
//           <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//             <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
//               <h4 className="font-bold text-center text-sm">PROJECT COST REPORTS</h4>
//               <p className="text-center text-xs opacity-90">(By Discipline)</p>
//             </div>
//             <div className="p-4">
//               <div className="text-center mb-4">
//                 <div className="bg-gray-200 rounded-lg h-24 flex items-center justify-center">
//                   <span className="text-gray-500">Discipline Chart</span>
//                 </div>
//               </div>
//               <div className="space-y-2 text-sm">
//                 <div className="flex justify-between">
//                   <span>Civil:</span>
//                   <span className="font-bold">₹2.8L</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>MEP:</span>
//                   <span className="font-bold">₹0.9L</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Finishing:</span>
//                   <span className="font-bold">₹0.5L</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Activities Ongoing */}
//           <div className="bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-gray-300 p-6 rounded-2xl shadow-xl">
//             <h4 className="font-bold text-center mb-6 text-gray-800 text-xl border-b-2 border-gray-400 pb-3">ACTIVITIES ONGOING</h4>
//             <div className="space-y-4">
//               {[
//                 'Concrete Casting of 8th Floor B1',
//                 'Block Works 4th & 5th Floors B1',
//                 'Conduite & Trays from GF to 3rd FB1',
//                 'Duct Installation GF & 2nd Floor B1',
//                 'Plastering GF & 1st Floor B2',
//                 'Duct Installation 4th & 5th Floor B2',
//                 'Plaster of Facade B2',
//                 'Roof Insulation & W.P B2'
//               ].map((activity, index) => (
//                 <div key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
//                   <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
//                     {index + 1}
//                   </div>
//                   <div>
//                     <div className="font-semibold text-gray-800 text-sm">{activity}</div>
//                     <div className="text-xs text-gray-600 mt-1">Progress: {75 + (index * 3)}% | On Schedule</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;