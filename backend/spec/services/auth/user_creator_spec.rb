require 'rails_helper'

describe Auth::UserCreator do
  let(:subject) { described_class.new(name: name, email: email, password: password) }

  let(:name) { Faker::Name.name }
  let(:email) { Faker::Internet.email }
  let(:password) { Faker::Internet.password(min_length: 8) }

  describe '#create!' do
    context 'when the User doesn\'t exist' do
      it 'creates a User' do
        expect { subject.create! }.to change(User, :count).by(1)
      end

      it 'leaves it unverified' do
        expect(subject.create!).not_to be_verified
      end

      it 'verifies it when signups are not verified', :no_signup_verification do
        expect(subject.create!).to be_verified
      end
    end

    context 'when the User exists' do
      before do
        create(:user, email: email)
      end

      it 'raises an error' do
        expect { subject.create! }.to raise_error(Auth::UserCreator::UserAlreadyExists)
      end
    end
  end
end
