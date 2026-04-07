
import { UserOutlined, EditOutlined, SaveOutlined, CloseOutlined } from '@ant-design/icons';

const Profile = () => {
  return (
    <div className="min-h-screen bg-[#f1f3f6] dark:bg-zinc-950 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-3xl mx-auto bg-white dark:bg-zinc-900 shadow-sm border border-gray-200 dark:border-zinc-800 rounded-sm overflow-hidden">
        
        {/* Profile Header */}
        <div className="p-6 border-b border-gray-100 dark:border-zinc-800 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800 dark:text-white tracking-tight uppercase">Profile Details</h1>
          <button className="flex items-center gap-2 text-[#ff3f6c] dark:text-[#ff527b] font-bold text-sm border border-[#ff3f6c] dark:border-[#ff527b] px-4 py-1.5 rounded-sm hover:bg-[#ff3f6c] hover:text-white transition-all">
            <EditOutlined /> EDIT
          </button>
        </div>

        {/* Profile Form Fields */}
        <div className="p-8 space-y-8">
          
          {/* Full Name Field */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <label className="text-sm font-medium text-gray-500 dark:text-zinc-400">Full Name</label>
            <div className="md:col-span-2">
              <input 
                type="text" 
                defaultValue="Shreya Ojha" 
                className="w-full bg-transparent border-b border-gray-300 dark:border-zinc-700 py-2 outline-none focus:border-[#ff3f6c] dark:text-white transition-colors"
                placeholder="Enter your name"
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <label className="text-sm font-medium text-gray-500 dark:text-zinc-400">Email ID</label>
            <div className="md:col-span-2">
              <input 
                type="email" 
                defaultValue="shreya.ojha@example.com" 
                className="w-full bg-transparent border-b border-gray-300 dark:border-zinc-700 py-2 outline-none focus:border-[#ff3f6c] dark:text-white transition-colors"
              />
            </div>
          </div>

          {/* Mobile Field */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <label className="text-sm font-medium text-gray-500 dark:text-zinc-400">Mobile Number</label>
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 border-b border-gray-300 dark:border-zinc-700 py-2">
                <span className="text-gray-400 dark:text-zinc-500">+91</span>
                <input 
                  type="text" 
                  defaultValue="9876543210" 
                  className="w-full bg-transparent outline-none focus:border-[#ff3f6c] dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Gender Field */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <label className="text-sm font-medium text-gray-500 dark:text-zinc-400">Gender</label>
            <div className="md:col-span-2 flex gap-6 mt-2">
              <label className="flex items-center gap-2 cursor-pointer text-gray-700 dark:text-zinc-300">
                <input type="radio" name="gender" className="accent-[#ff3f6c]" defaultChecked /> Female
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-gray-700 dark:text-zinc-300">
                <input type="radio" name="gender" className="accent-[#ff3f6c]" /> Male
              </label>
            </div>
          </div>

          {/* Date of Birth */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <label className="text-sm font-medium text-gray-500 dark:text-zinc-400">Date of Birth</label>
            <div className="md:col-span-2">
              <input 
                type="text" 
                placeholder="DD / MM / YYYY"
                className="w-full bg-transparent border-b border-gray-300 dark:border-zinc-700 py-2 outline-none focus:border-[#ff3f6c] dark:text-white transition-colors"
              />
            </div>
          </div>

          {/* Location / City */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <label className="text-sm font-medium text-gray-500 dark:text-zinc-400">Location</label>
            <div className="md:col-span-2">
              <input 
                type="text" 
                defaultValue="Ghaziabad, Uttar Pradesh"
                className="w-full bg-transparent border-b border-gray-300 dark:border-zinc-700 py-2 outline-none focus:border-[#ff3f6c] dark:text-white transition-colors"
              />
            </div>
          </div>

        </div>

        {/* Save/Cancel Buttons Area */}
        <div className="p-8 bg-gray-50 dark:bg-zinc-800/50 border-t border-gray-100 dark:border-zinc-800 flex gap-4">
          <button className="flex-1 bg-[#ff3f6c] text-white py-3 font-bold text-sm rounded-sm hover:bg-[#e63962] transition-colors shadow-sm">
            SAVE DETAILS
          </button>
          <button className="flex-1 bg-white dark:bg-zinc-900 text-gray-600 dark:text-zinc-300 py-3 font-bold text-sm rounded-sm border border-gray-200 dark:border-zinc-700 hover:border-gray-400 transition-all">
            CANCEL
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;