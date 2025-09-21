import { initializeApp, getApps } from 'firebase/app';

const firebaseConfig = {
  projectId: "studio-6562640757-9c624",
  appId: "1:337343379962:web:72ed0e573f7c1f41534c43",
  apiKey: "AIzaSyBFRWigQm-zVo-SvD86Jg36CmcmtTnP-ms",
  authDomain: "studio-6562640757-9c624.firebaseapp.com",
  messagingSenderId: "337343379962"
};

let firebaseApp;
if (!getApps().length) {
  firebaseApp = initializeApp(firebaseConfig);
}

export { firebaseApp };
