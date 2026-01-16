import bcrypt from 'bcryptjs';

const password = 'TrackRate@123';
const saltRounds = 10;

// Generate hash
const generateHash = async () => {
  const hash = await bcrypt.hash(password, saltRounds);
  console.log('Password: TrackRate@123');
  console.log('Hashed Password:', hash);
  console.log('\nCopy this hash for all users:');
  console.log('==============================');
  console.log(hash);
};

generateHash();