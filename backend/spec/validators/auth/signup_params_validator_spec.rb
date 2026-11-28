require 'rails_helper'

describe Auth::SignupParamsValidator, type: :model do
  subject(:validator) { described_class.new(params) }

  let(:params) { { email: email, password: password, name: name} }
  let(:email) { Faker::Internet.email }
  let(:name) { Faker::Name.name }
  let(:password) { Faker::Internet.password(min_length: 7) }

  describe 'validations' do
    it { should validate_presence_of(:name) }
    it { should validate_presence_of(:email) }
    it { should validate_presence_of(:password) }
    it { should validate_length_of(:password).is_at_least(6) }
  end

  describe '#validate' do
    context 'when params are valid' do
      it 'returns true' do
        expect(validator.validate).to be(true)
      end
    end

    context 'when name is missing' do
      let(:name) { nil }

      it 'returns false' do
        expect(validator.validate).to be(false)
      end
    end

    context 'when email is missing' do
      let(:email) { nil }

      it 'returns false' do
        expect(validator.validate).to be(false)
      end
    end

    context 'when password is missing' do
      let(:password) { nil }

      it 'returns false' do
        expect(validator.validate).to be(false)
      end
    end
  end
end
