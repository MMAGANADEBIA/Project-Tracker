export default function NewProject() {
    return (
        <div className="flex flex-row justify-center">
            <form className="w-[50%]">
                <div className="flex flex-col gap-4">
                    <label>Project Name</label>
                    <input 
                    type="text" 
                    name="projectName" id="projectName" 
                    className="rounded-sm border border-gray-500 bg-gray-900 px-4 py-2" 
                    minLength={5} maxLength={50} required />
                </div>
            </form>
        </div>
    );
}