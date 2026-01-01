import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { Profile } from './entities/profile.entity';
import { UserType } from './enums/userType.enum';
import { ProfileRoles } from "src/users/enums/profileRoles.enum"; 
import { Contact } from './entities/contact.entity';
import { CreateContactDto } from './dto/create-contact.dto';
import { ContactType } from './enums/contactType.enum';
import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm/browser';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>,
    @InjectRepository(Contact)
    private readonly contactRepository: Repository<Contact>,
    private readonly dataSource: DataSource
  ){}

 async create(createUserDto: CreateUserDto): Promise<User> {
  const { fullName, cpf_cnpj, email, userName, password, passwordConfirm } = createUserDto;

  if (password !== passwordConfirm) {
    throw new BadRequestException('As senhas não conferem.');
  }

  const docLength = cpf_cnpj.replace(/\D/g, '').length;
  const clientType = docLength === 14 ? UserType.ENTERPRISE : UserType.INDIVIDUAL;
  const internalRole = docLength === 14 ? ProfileRoles.MANAGER : ProfileRoles.MEMBER;

    return await this.dataSource.transaction(async (manager) => {
      const userRepository = manager.withRepository(this.userRepository);
      const profileRepository = manager.withRepository(this.profileRepository);

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = userRepository.create({
        email,
        passwordHash: hashedPassword,
      });
      const newUser = await userRepository.save(user);

      const profile = profileRepository.create({
        userName,
        fullName,
        cpf_cnpj,
        internalRole,
        userType: clientType,
        user: newUser,
      });
      await profileRepository.save(profile);

      return newUser;
    });
  }

  async findAllUsers(): Promise<User[]> {
    return await this.userRepository.find({ 
        relations: {
          profile: true,
          bots: true,
        },
        order: {
          createAt: 'DESC',
        }
     }) 
  }

  async findOneUser(id: number): Promise<User> {
    return await this.userRepository.findOneOrFail({ where: { id }});
  }

  async updateUser(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['profile'],
    });

    if (!user) throw new NotFoundException('Usuário não encontrado!');

    const { fullName, cpf_cnpj, email, password, ...res } = updateUserDto;

    /*if (password) {
      // ToDo: Chamar o security service aqui para a senha !
    }*/

    if (email) user.email = email;

    if (user.profile) {
      if (fullName) user.profile.fullName = fullName;
      if (cpf_cnpj) user.profile.cpf_cnpj = cpf_cnpj;
      if (cpf_cnpj) {
        const docLength = cpf_cnpj.replace(/\D/g, '').length;
        user.profile.userType = docLength === 14 ? UserType.ENTERPRISE : UserType.INDIVIDUAL;
      }
    }

    await this.userRepository.save(user);
    await this.profileRepository.save(user.profile);

    return user;
  }

  async removeUser(id: number) {
    const user = await this.findOneUser(id)
    await this.userRepository.softDelete(id)   
  }

  async restoreUser(id: number): Promise<User> {
    const restoreResponse = await this.userRepository.restore(id);

    if (restoreResponse.affected === 0) {
      throw new NotFoundException(`Usuário com ID: ${id} não encontrado ou já está ativo.`);
    }

    return await this.findOneUser(id);
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({ where: { email } });
  }

  // Contacts Functions!

  async createContact(userId: number,  createContactDto: CreateContactDto): Promise<Contact> {
    const user = await this.findOneUser(userId);

    const { value, type, isPrimary, label } = createContactDto;

    if (isPrimary) {
      await this.contactRepository.update(
        { user: {id: userId }, isPrimary: true },
        { isPrimary: false }
      );
    }

    const contact = this.contactRepository.create({
      value,
      type,
      isPrimary,
      label,
      user   
    })

    return await this.contactRepository.save(contact)
  }

  async findAllContactsByUser(userId: number): Promise<Contact[]> {

    const user = await this.findOneUser(userId);

    return await this.contactRepository.find({ 
      where: {
        user: { id: userId }
      },
      order: { id: 'DESC' },        
    });

  }

  async findContactByType(userId: number, contactType: ContactType): Promise<Contact[]> {

    const user = this.findOneUser(userId);

    return await this.contactRepository.find({
      where: { 
        user: { id: userId },
        type: contactType,
       }
    })

  }

  async removeContact(userId: number, contactId: number): Promise<void> {

    const contact = await this.contactRepository.findOneBy({
      id: contactId,
      user: { id: userId }
    });

    if (!contact) {
      throw new NotFoundException('Contato nã encontrado para este usuário.');
    }

    await this.contactRepository.softDelete(contactId);

  }

  async restoreContact(userId: number, contactId: number) {
    const user = await this.findOneUser(userId);

    const restoreResponse = await this.contactRepository.restore({
      id: contactId,
      user: { id: userId }
    });

    if (restoreResponse.affected === 0 ) {
      throw new NotFoundException(`Contato com ID: ${contactId} não encontrado ou já esta ativo.`);
    }

    return await this.findOneContact(userId, contactId);
  }

  async findOneContact(userId: number, contactId: number): Promise<Contact> {

    const user = await this.findOneUser(userId);

    return await this.contactRepository.findOneByOrFail({
      id: contactId,
      user: { id: userId }
    });
  }

}
