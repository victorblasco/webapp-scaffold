require 'rails_helper'

describe Auth::UserAuthenticator do
  let (:subject) { described_class.new(email: email, password: password) }
  let (:email) { Faker::Internet.email }
  let (:password) { Faker::Internet.password(min_length: 8) }

  describe '#authenticate!' do
    context 'when the user exists' do
      let!(:user) { create(:user, email: email, password: password) }

      it 'returns the user' do
        expect(subject.authenticate!).to eq(user)
      end

      context 'when user has no api_key' do
        before { user.update!(api_key: nil) }

        it 'generates a new api_key' do
          expect do
            subject.authenticate!
            user.reload
          end.to change(user, :api_key).from(nil)
        end
      end

      context 'when user already has an api_key' do
        it 'keeps the existing api_key' do
          original_key = user.api_key
          subject.authenticate!
          user.reload
          expect(user.api_key).to eq(original_key)
        end
      end
    end

    # The branch that broke these specs when it was added: the factory kept
    # building unverified users and every login stopped working, with nothing
    # asserting the refusal on purpose.
    context 'when the user has not verified their email' do
      let!(:user) { create(:user, :unverified, email: email, password: password) }

      it 'refuses the login and says why' do
        expect(subject.authenticate!).to eq(error: :not_verified)
      end

      it 'does not hand out an api_key' do
        expect { subject.authenticate! }.not_to change { user.reload.api_key }
      end
    end

    context 'when the password is wrong' do
      let!(:user) { create(:user, email: email, password: 'the-real-one') }

      it 'returns nil' do
        expect(subject.authenticate!).to be_nil
      end

      it 'returns the user with FAKE_AUTH', :fake_auth do
        expect(subject.authenticate!).to eq(user)
      end
    end

    context 'when the user doesn\'t exist' do
      it 'returns nil' do
        expect(subject.authenticate!).to be_nil
      end
    end
  end
end
