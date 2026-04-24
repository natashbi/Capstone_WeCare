import { useState, useRef } from 'react';
import {
  ChevronRight, AlertCircle, Sparkles, UserPlus, AlertTriangle,
  Shield, Stethoscope, Activity, Heart, Clock, CheckCircle2,
  User, Plus, Trash2, ArrowLeft
} from 'lucide-react';
import { api } from '../services/api.js';

// ============ LOGIN SCREEN ============
const LoginScreen = ({ onLogin, onRegister }) => {
  const [logoError, setLogoError] = useState(false);
  const [mode, setMode] = useState('signin'); // 'signin' | 'register'
  const [loading, setLoading] = useState(false);

  // Sign-in state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Registration state
  const [reg, setReg] = useState({
    name: '', employeeId: '', department: '', email: '', phone: '',
    age: '', gender: 'Female', password: '', confirmPassword: '', photo: null,
    dependents: []
  });
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);
  const photoInputRef = useRef(null);
  const depPhotoRefs = useRef({});

  const handleLogin = async () => {
    setLoginError('');
    if (!username.trim() || !password.trim()) {
      setLoginError('Please enter both username and password.');
      return;
    }
    setLoading(true);
    try {
      const result = await api.login({ username: username.trim(), password });
      onLogin(result);
    } catch (err) {
      setLoginError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setReg(prev => ({ ...prev, photo: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleDepPhotoUpload = (idx, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setReg(prev => ({
        ...prev,
        dependents: prev.dependents.map((d, i) => i === idx ? { ...d, photo: ev.target.result } : d)
      }));
    };
    reader.readAsDataURL(file);
  };

  const addDependent = () => {
    setReg(prev => ({
      ...prev,
      dependents: [...prev.dependents, { name: '', relationship: 'Spouse', age: '', photo: null }]
    }));
  };

  const updateDependent = (idx, field, value) => {
    setReg(prev => ({
      ...prev,
      dependents: prev.dependents.map((d, i) => i === idx ? { ...d, [field]: value } : d)
    }));
  };

  const removeDependent = (idx) => {
    setReg(prev => ({
      ...prev,
      dependents: prev.dependents.filter((_, i) => i !== idx)
    }));
  };

  const handleRegister = async () => {
    setRegError('');
    if (!reg.name || !reg.employeeId || !reg.department || !reg.email || !reg.password) {
      setRegError('Please complete all required fields (marked with *).');
      return;
    }
    if (reg.password !== reg.confirmPassword) {
      setRegError('Passwords do not match.');
      return;
    }
    if (reg.password.length < 8) {
      setRegError('Password must be at least 8 characters long.');
      return;
    }
    if (!/[0-9]/.test(reg.password)) {
      setRegError('Password must contain at least one number.');
      return;
    }
    setLoading(true);
    try {
      await onRegister(reg);
      setRegSuccess(true);
    } catch (err) {
      setRegError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-yellow-50 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-300 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

      <div className="relative grid md:grid-cols-2 gap-0 max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100">
        {/* Left: Branding */}
        <div className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-900 p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 rounded-full blur-3xl opacity-20"></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg overflow-hidden bg-yellow-400">
                {!logoError ? (
                  <img
                    src="/logos/logo.png"
                    alt="WeCare Logo"
                    className="w-full h-full object-cover"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <Heart className="w-6 h-6 text-emerald-900" fill="currentColor" />
                )}
              </div>
              <div>
                <div className="font-display text-xl font-bold leading-none">WeCare</div>
                <div className="text-xs text-emerald-200 mt-0.5">Health Care Services</div>
              </div>
            </div>

            <h1 className="font-display text-5xl font-semibold leading-tight mb-4 tracking-tight">
              Care that follows <em className="text-yellow-300 not-italic font-bold">you</em>.
            </h1>
            <p className="text-emerald-100 text-lg leading-relaxed mb-8 max-w-sm">
              Consultation & Medical Assistance Management for Wesleyan University–Philippines.
            </p>

            <div className="space-y-3">
              {[
                { icon: Shield, text: '₱150,000 annual coverage per member' },
                { icon: Stethoscope, text: 'Streamlined consultations & LOA' },
                { icon: Activity, text: 'Real-time balance tracking' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-emerald-100">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-yellow-300" />
                  </div>
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-6 border-t border-emerald-600/50">
              <div className="text-xs text-emerald-200 tracking-widest uppercase">Wesleyan University — Philippines</div>
              <div className="text-sm text-emerald-100 mt-1">Mabini Extension, Cabanatuan City</div>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="p-10 flex flex-col justify-center max-h-[90vh] overflow-y-auto scrollbar-thin">
          {/* Tab switcher */}
          {!regSuccess && (
            <div className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-6">
              <button
                onClick={() => { setMode('signin'); setLoginError(''); }}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  mode === 'signin' ? 'bg-white text-emerald-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setMode('register'); setRegError(''); }}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  mode === 'register' ? 'bg-white text-emerald-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                Register as Member
              </button>
            </div>
          )}

          {regSuccess ? (
            /* ============ REGISTRATION SUCCESS ============ */
            <div className="text-center py-6">
              <div className="w-20 h-20 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-5">
                <CheckCircle2 className="w-10 h-10 text-emerald-700" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-emerald-900 mb-2">Registration Submitted!</h2>
              <p className="text-gray-700 text-sm mb-6 max-w-sm mx-auto">
                Your registration has been received and is now pending approval by the WeCare Coordinator.
                The Coordinator will verify your permanent employment status before activating your account.
              </p>
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 text-left">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-yellow-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-yellow-900 text-sm">What happens next?</div>
                    <ul className="text-xs text-yellow-800 mt-1.5 space-y-1">
                      <li>• Coordinator reviews your registration</li>
                      <li>• You'll receive an email once approved</li>
                      <li>• After approval, you can sign in with your credentials</li>
                    </ul>
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setRegSuccess(false);
                  setMode('signin');
                  setReg({
                    name: '', employeeId: '', department: '', email: '', phone: '',
                    age: '', gender: 'Female', password: '', confirmPassword: '', photo: null,
                    dependents: []
                  });
                }}
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white py-3 rounded-xl font-semibold text-sm"
              >
                Back to Sign In
              </button>
            </div>
          ) : mode === 'signin' ? (
            /* ============ SIGN IN ============ */
            <>
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-900 rounded-full text-xs font-medium mb-3">
                  <Sparkles className="w-3 h-3" /> Internal Access
                </div>
                <h2 className="font-display text-3xl font-semibold text-emerald-900 mb-1">Welcome back</h2>
                <p className="text-gray-600 text-sm">Sign in with your registered account credentials.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Username or Email</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                    placeholder="Enter your username"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-600 focus:outline-none transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-600 focus:outline-none transition-colors text-sm"
                  />
                </div>

                {loginError && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-red-800">{loginError}</div>
                  </div>
                )}

                <button
                  onClick={handleLogin}
                  disabled={loading}
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-emerald-800/20 hover:shadow-xl hover:shadow-emerald-800/30 flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? 'Signing in...' : <><span>Sign In</span> <ChevronRight className="w-4 h-4" /></>}
                </button>

                <div className="pt-4 border-t border-gray-100">
                  <div className="text-[11px] text-gray-500 text-center mb-2">Demo credentials for testing</div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="bg-purple-50 rounded-lg p-2">
                      <div className="font-semibold text-purple-900">Admin (IT)</div>
                      <div className="text-gray-600 font-mono">admin / admin123</div>
                    </div>
                    <div className="bg-emerald-50 rounded-lg p-2">
                      <div className="font-semibold text-emerald-900">Coordinator</div>
                      <div className="text-gray-600 font-mono">coordinator / coord123</div>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-2">
                      <div className="font-semibold text-yellow-900">Director</div>
                      <div className="text-gray-600 font-mono">director / director123</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-2">
                      <div className="font-semibold text-blue-900">Member</div>
                      <div className="text-gray-600 font-mono">c.tiglao / member123</div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* ============ REGISTER ============ */
            <>
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={() => { setMode('signin'); setRegError(''); }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Back to sign in"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-700" />
                </button>
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full text-xs font-medium mb-3">
                    <UserPlus className="w-3 h-3" /> New Member Registration
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-emerald-900 mb-1">Join WeCare Program</h2>
                  <p className="text-gray-600 text-sm">For permanent employees of Wesleyan University.</p>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-4 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-700 flex-shrink-0 mt-0.5" />
                <div className="text-[11px] text-yellow-900">
                  <strong>Note:</strong> Only permanent employees are eligible. Your registration requires Coordinator approval before you can sign in.
                </div>
              </div>

              <div className="space-y-3">
                {/* Photo upload */}
                <div className="flex items-center gap-4 pb-3 border-b border-gray-100">
                  {reg.photo ? (
                    <img src={reg.photo} alt="Preview" className="w-16 h-16 rounded-xl object-cover border-2 border-yellow-400" />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center">
                      <User className="w-6 h-6 text-gray-400" />
                    </div>
                  )}
                  <div className="flex-1">
                    <input ref={photoInputRef} type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="text-xs bg-emerald-800 hover:bg-emerald-900 text-white px-3 py-1.5 rounded-lg font-semibold"
                    >
                      {reg.photo ? 'Change photo' : 'Upload photo'}
                    </button>
                    <p className="text-[11px] text-gray-500 mt-1">JPG or PNG, max 2MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 uppercase mb-1">Full Name *</label>
                    <input
                      type="text" value={reg.name}
                      onChange={e => setReg(p => ({ ...p, name: e.target.value }))}
                      placeholder="Juan Dela Cruz"
                      className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 uppercase mb-1">Employee ID *</label>
                    <input
                      type="text" value={reg.employeeId}
                      onChange={e => setReg(p => ({ ...p, employeeId: e.target.value }))}
                      placeholder="WUP-2026-001"
                      className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 uppercase mb-1">Department *</label>
                  <input
                    type="text" value={reg.department}
                    onChange={e => setReg(p => ({ ...p, department: e.target.value }))}
                    placeholder="College of Nursing"
                    className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 uppercase mb-1">Email *</label>
                    <input
                      type="email" value={reg.email}
                      onChange={e => setReg(p => ({ ...p, email: e.target.value }))}
                      placeholder="juan@wup.edu.ph"
                      className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 uppercase mb-1">Phone</label>
                    <input
                      type="tel" value={reg.phone}
                      onChange={e => setReg(p => ({ ...p, phone: e.target.value }))}
                      placeholder="09XX XXX XXXX"
                      className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 uppercase mb-1">Age</label>
                    <input
                      type="number" value={reg.age}
                      onChange={e => setReg(p => ({ ...p, age: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 uppercase mb-1">Gender</label>
                    <select
                      value={reg.gender}
                      onChange={e => setReg(p => ({ ...p, gender: e.target.value }))}
                      className="w-full px-2 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm bg-white"
                    >
                      <option>Female</option>
                      <option>Male</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 uppercase mb-1">Password *</label>
                    <input
                      type="password" value={reg.password}
                      onChange={e => setReg(p => ({ ...p, password: e.target.value }))}
                      placeholder="At least 6 characters"
                      className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 uppercase mb-1">Confirm *</label>
                    <input
                      type="password" value={reg.confirmPassword}
                      onChange={e => setReg(p => ({ ...p, confirmPassword: e.target.value }))}
                      placeholder="Re-type password"
                      className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-emerald-600 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Dependents section */}
                <div className="pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="text-xs font-bold text-emerald-900 uppercase tracking-wider">Dependents</div>
                      <div className="text-[11px] text-gray-500">Add family members covered by your benefits</div>
                    </div>
                    <button
                      type="button"
                      onClick={addDependent}
                      className="text-xs bg-yellow-400 hover:bg-yellow-500 text-emerald-900 px-2.5 py-1.5 rounded-lg font-semibold flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add
                    </button>
                  </div>

                  {reg.dependents.length === 0 && (
                    <div className="text-[11px] text-gray-400 italic bg-gray-50 rounded-lg p-3 text-center">
                      No dependents added. Click "Add" to include a spouse, child, or other dependent.
                    </div>
                  )}

                  <div className="space-y-2">
                    {reg.dependents.map((d, idx) => (
                      <div key={idx} className="bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                        <div className="flex items-start gap-2">
                          {d.photo ? (
                            <img src={d.photo} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-white border-2 border-dashed border-gray-300 flex items-center justify-center flex-shrink-0">
                              <User className="w-4 h-4 text-gray-400" />
                            </div>
                          )}
                          <input
                            ref={el => depPhotoRefs.current[idx] = el}
                            type="file" accept="image/*"
                            onChange={(e) => handleDepPhotoUpload(idx, e)}
                            className="hidden"
                          />
                          <div className="flex-1 grid grid-cols-3 gap-1.5">
                            <input
                              type="text" value={d.name}
                              onChange={e => updateDependent(idx, 'name', e.target.value)}
                              placeholder="Full name"
                              className="col-span-2 px-2 py-1.5 rounded-md border border-gray-200 focus:border-emerald-600 focus:outline-none text-xs"
                            />
                            <select
                              value={d.relationship}
                              onChange={e => updateDependent(idx, 'relationship', e.target.value)}
                              className="px-1.5 py-1.5 rounded-md border border-gray-200 focus:border-emerald-600 focus:outline-none text-xs bg-white"
                            >
                              <option>Spouse</option>
                              <option>Child</option>
                              <option>Parent</option>
                              <option>Sibling</option>
                            </select>
                            <input
                              type="number" value={d.age}
                              onChange={e => updateDependent(idx, 'age', e.target.value)}
                              placeholder="Age"
                              className="px-2 py-1.5 rounded-md border border-gray-200 focus:border-emerald-600 focus:outline-none text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => depPhotoRefs.current[idx]?.click()}
                              className="px-2 py-1.5 text-[10px] bg-white hover:bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-md font-semibold"
                            >
                              {d.photo ? 'Change' : 'Photo'}
                            </button>
                            <button
                              type="button"
                              onClick={() => removeDependent(idx)}
                              className="px-2 py-1.5 text-[10px] bg-white hover:bg-red-50 border border-red-200 text-red-700 rounded-md font-semibold flex items-center justify-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {regError && (
                  <div className="bg-red-50 border border-red-200 text-red-800 text-xs px-3 py-2 rounded-lg flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <div>{regError}</div>
                  </div>
                )}

                <button
                  onClick={handleRegister}
                  disabled={loading}
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-emerald-800/20 flex items-center justify-center gap-2 disabled:opacity-60 mt-2"
                >
                  {loading ? 'Submitting...' : <><span>Submit Registration</span> <ChevronRight className="w-4 h-4" /></>}
                </button>

                <p className="text-[11px] text-center text-gray-500">
                  Your account will be activated once approved by the Coordinator.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
